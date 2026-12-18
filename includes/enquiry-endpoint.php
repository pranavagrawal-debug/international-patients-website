<?php
declare(strict_types=1);

/**
 * POST /api/enquiry  (JSON)  — used by the procedure pop-up and the "Book" form.
 * Checks the data, keeps up to 5 photos (JPEG/PNG/WebP, max ~3 MB each after decoding)
 * and forwards everything to LEAD_WEBHOOK_URL via send_enquiry().
 * Replies {"ok":true} only when the webhook accepted it; otherwise the page sends the
 * visitor to WhatsApp so no enquiry is lost.
 */
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');

function enquiry_reply(bool $ok, string $error = '', int $code = 200): void
{
    http_response_code($code);
    echo json_encode($ok ? ['ok' => true] : ['ok' => false, 'error' => $error]);
    exit;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    enquiry_reply(false, 'Use POST', 405);
}

$raw = file_get_contents('php://input', false, null, 0, 4_400_000) ?: '';
$in  = json_decode($raw, true);
if (!is_array($in)) {
    enquiry_reply(false, 'Invalid request', 400);
}

$clean = static fn ($v, int $max = 200): string =>
    mb_substr(trim(preg_replace('/[\x00-\x08\x0B\x0C\x0E-\x1F]/u', '', (string) ($v ?? ''))), 0, $max);

$lead = [
    'submitted_at' => gmdate('c'),
    'name'         => $clean($in['name'] ?? ''),
    'phone'        => $clean($in['phone'] ?? '', 40),
    'email'        => $clean($in['email'] ?? '', 150),
    'country'      => $clean($in['country'] ?? '', 80),
    'treatment'    => $clean($in['treatment'] ?? '', 150),
    'language'     => $clean($in['language'] ?? '', 60),
    'gender'       => $clean($in['gender'] ?? '', 40),
    'heard_from'   => $clean($in['heard_from'] ?? '', 150),
    'message'      => $clean($in['message'] ?? '', 3000),
    'source'       => $clean($in['source'] ?? 'website', 80),
    'page'         => $clean($in['page'] ?? '', 300),
    'photos'       => [],
];

if ($lead['name'] === '' || !preg_match('/^\+?\d[\d ]{5,}$/', $lead['phone'])) {
    enquiry_reply(false, 'Name and a valid phone number are required', 422);
}
if ($lead['email'] !== '' && !filter_var($lead['email'], FILTER_VALIDATE_EMAIL)) {
    $lead['email'] = '';
}

$photos = is_array($in['photos'] ?? null) ? array_slice($in['photos'], 0, 5) : [];
foreach ($photos as $i => $p) {
    $data = (string) ($p['data'] ?? '');
    if (!preg_match('#^data:image/(jpeg|png|webp);base64,(.+)$#', $data, $m)) {
        continue;
    }
    $bin = base64_decode($m[2], true);
    if ($bin === false || strlen($bin) > 3_000_000 || @getimagesizefromstring($bin) === false) {
        continue;
    }
    $name = preg_replace('/[^A-Za-z0-9._-]+/', '-', (string) ($p['name'] ?? 'photo')) ?: 'photo';
    $lead['photos'][] = [
        'filename' => sprintf('%s-%d-%s', date('Ymd-His'), $i + 1, $name),
        'mime'     => 'image/' . $m[1],
        'base64'   => base64_encode($bin),
    ];
}
$lead['photo_count'] = count($lead['photos']);

enquiry_reply(send_enquiry($lead), 'Could not deliver the enquiry');

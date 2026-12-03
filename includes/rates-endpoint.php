<?php
declare(strict_types=1);

/**
 * GET /api/rates  ->  {"ok":true,"date":"2026-12-03","rates":{"EUR":0.92,...}}  (units of each currency per 1 USD)
 * Live rates from open.er-api.com (free, no key), cached for 6 hours in the server's temp folder.
 * If the live source cannot be reached, the last cached rates are used; if there are none, {"ok":false}
 * and the calculator falls back to its built-in approximate rates.
 */
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: public, max-age=3600');

$cache = sys_get_temp_dir() . '/ta_rates_usd.json';
$ttl   = 6 * 3600;

if (is_file($cache) && (time() - (int) filemtime($cache)) < $ttl) {
    readfile($cache);
    exit;
}

$body = '';
$url  = 'https://open.er-api.com/v6/latest/USD';
if (function_exists('curl_init')) {
    $ch = curl_init($url);
    curl_setopt_array($ch, [CURLOPT_RETURNTRANSFER => true, CURLOPT_TIMEOUT => 6, CURLOPT_CONNECTTIMEOUT => 4]);
    $body = (string) curl_exec($ch);
    curl_close($ch);
} else {
    $body = (string) @file_get_contents($url, false, stream_context_create(['http' => ['timeout' => 6]]));
}

$j = json_decode($body, true);
if (is_array($j) && ($j['result'] ?? '') === 'success' && is_array($j['rates'] ?? null)) {
    $out = json_encode([
        'ok'    => true,
        'date'  => gmdate('j M Y', (int) ($j['time_last_update_unix'] ?? time())),
        'rates' => $j['rates'],
    ]);
    @file_put_contents($cache, $out);
    echo $out;
    exit;
}

if (is_file($cache)) {
    readfile($cache);
    exit;
}
echo json_encode(['ok' => false]);

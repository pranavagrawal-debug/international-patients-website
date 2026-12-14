<?php
declare(strict_types=1);

/**
 * /api/prices  —  lets the price editor publish straight to the live site.
 *
 * GET   -> {"ok":true,"ready":true|false,"reason":"..."}   is publishing set up?
 * POST  -> {"password":"...","content":"...file text..."}  writes public/assets/calculator-data.js
 *          and GitHub/Vercel redeploy on their own.
 *
 * Needs two environment variables in Vercel (Settings -> Environment Variables):
 *   PRICE_EDITOR_PASSWORD   any password you choose; whoever knows it can change prices
 *   GITHUB_TOKEN            a fine-grained GitHub token with Contents: Read and write on this repo
 * Optional:
 *   GITHUB_REPO             defaults to pranavagrawal-debug/international-patients-website
 *   GITHUB_BRANCH           defaults to main
 */

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');

const PRICES_PATH = 'public/assets/calculator-data.js';
const MAX_BYTES   = 2 * 1024 * 1024;

function out(array $a, int $code = 200): never {
    http_response_code($code);
    echo json_encode($a);
    exit;
}

$pass  = (string) (getenv('PRICE_EDITOR_PASSWORD') ?: '');
$token = (string) (getenv('GITHUB_TOKEN') ?: '');
$repo  = (string) (getenv('GITHUB_REPO') ?: 'pranavagrawal-debug/international-patients-website');
$branch = (string) (getenv('GITHUB_BRANCH') ?: 'main');

$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';

// ---- is it set up? -------------------------------------------------------
if ($method === 'GET') {
    if ($pass === '' || $token === '') {
        out([
            'ok' => true,
            'ready' => false,
            'reason' => 'Publishing is not set up yet. Add PRICE_EDITOR_PASSWORD and GITHUB_TOKEN in Vercel, then redeploy.',
        ]);
    }
    out(['ok' => true, 'ready' => true]);
}

if ($method !== 'POST') {
    out(['ok' => false, 'error' => 'Use POST.'], 405);
}

if ($pass === '' || $token === '') {
    out(['ok' => false, 'error' => 'Publishing is not set up on the server yet.'], 503);
}

$raw = (string) file_get_contents('php://input');
if ($raw === '' || strlen($raw) > MAX_BYTES) {
    out(['ok' => false, 'error' => 'Nothing sent, or the file is too large.'], 400);
}
$in = json_decode($raw, true);
if (!is_array($in)) {
    out(['ok' => false, 'error' => 'Could not read the request.'], 400);
}

// ---- password ------------------------------------------------------------
$given = (string) ($in['password'] ?? '');
if ($given === '' || !hash_equals($pass, $given)) {
    usleep(400000); // slow down guessing
    out(['ok' => false, 'error' => 'Wrong password.'], 401);
}

// ---- sanity-check the file before it goes anywhere near the live site -----
$content = (string) ($in['content'] ?? '');
if (strlen($content) < 500 || strlen($content) > MAX_BYTES) {
    out(['ok' => false, 'error' => 'That does not look like the price file.'], 400);
}
foreach (['window.CALC=', 'window.CALC.extra=', '"areas"'] as $needle) {
    if (!str_contains($content, $needle)) {
        out(['ok' => false, 'error' => 'The price file looks incomplete — nothing was published.'], 400);
    }
}

// ---- talk to GitHub ------------------------------------------------------
function gh(string $method, string $url, string $token, ?array $body = null): array {
    $ch = curl_init($url);
    $headers = [
        'Accept: application/vnd.github+json',
        'Authorization: Bearer ' . $token,
        'User-Agent: true-artis-price-editor',
        'X-GitHub-Api-Version: 2022-11-28',
    ];
    $opts = [
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_CUSTOMREQUEST  => $method,
        CURLOPT_HTTPHEADER     => $headers,
        CURLOPT_TIMEOUT        => 20,
        CURLOPT_CONNECTTIMEOUT => 8,
    ];
    if ($body !== null) {
        $opts[CURLOPT_POSTFIELDS] = json_encode($body);
        $headers[] = 'Content-Type: application/json';
        $opts[CURLOPT_HTTPHEADER] = $headers;
    }
    curl_setopt_array($ch, $opts);
    $res  = (string) curl_exec($ch);
    $code = (int) curl_getinfo($ch, CURLINFO_HTTP_CODE);
    $err  = curl_error($ch);
    curl_close($ch);
    return ['code' => $code, 'body' => json_decode($res, true), 'raw' => $res, 'err' => $err];
}

$api = 'https://api.github.com/repos/' . $repo . '/contents/' . PRICES_PATH;

// current file, for its sha
$cur = gh('GET', $api . '?ref=' . rawurlencode($branch), $token);
if ($cur['code'] === 401 || $cur['code'] === 403) {
    out(['ok' => false, 'error' => 'GitHub refused the token. Check GITHUB_TOKEN has Contents: Read and write on this repository.'], 502);
}
if ($cur['code'] !== 200 || !isset($cur['body']['sha'])) {
    out(['ok' => false, 'error' => 'Could not read the current price file from GitHub (HTTP ' . $cur['code'] . ').'], 502);
}

$put = gh('PUT', $api, $token, [
    'message' => 'Update prices from the price editor',
    'content' => base64_encode($content),
    'sha'     => $cur['body']['sha'],
    'branch'  => $branch,
]);

if ($put['code'] !== 200 && $put['code'] !== 201) {
    $msg = is_array($put['body']) ? (string) ($put['body']['message'] ?? '') : '';
    out(['ok' => false, 'error' => 'GitHub would not save the file' . ($msg !== '' ? ': ' . $msg : '') . '.'], 502);
}

out([
    'ok'     => true,
    'commit' => $put['body']['commit']['sha'] ?? null,
    'url'    => $put['body']['commit']['html_url'] ?? null,
]);

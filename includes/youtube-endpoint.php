<?php
declare(strict_types=1);

/**
 * GET /api/youtube  — list of videos on the True Artis YouTube channel (@trueartis.official).
 * The doctor pages match these by doctor name (see "yt" in public/assets/doctors.js).
 *
 * - With the env var YOUTUBE_API_KEY set (free, from Google Cloud Console → YouTube Data API v3),
 *   the whole upload history is read (up to 500 videos).
 * - Without it, the channel's public feed is used (YouTube only lists the latest 15 videos there).
 * Results are cached for 6 hours.
 */
const TA_YT_CHANNEL = 'UCwqWBfiGZH4MrUL0tTsJJ8A';

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: public, max-age=600, s-maxage=21600, stale-while-revalidate=86400');

function yt_get(string $url): ?string
{
    $ch = curl_init($url);
    curl_setopt_array($ch, [CURLOPT_RETURNTRANSFER => true, CURLOPT_TIMEOUT => 12, CURLOPT_FOLLOWLOCATION => true,
        CURLOPT_USERAGENT => 'Mozilla/5.0 (TrueArtis website)']);
    $body = curl_exec($ch);
    $code = (int) curl_getinfo($ch, CURLINFO_HTTP_CODE);
    curl_close($ch);
    return ($body !== false && $code >= 200 && $code < 300) ? (string) $body : null;
}

function yt_from_api(string $key): array
{
    $uploads = 'UU' . substr(TA_YT_CHANNEL, 2);
    $out = [];
    $page = '';
    for ($i = 0; $i < 10; $i++) {
        $url = 'https://www.googleapis.com/youtube/v3/playlistItems?part=snippet&maxResults=50&playlistId=' . $uploads
             . '&key=' . rawurlencode($key) . ($page !== '' ? '&pageToken=' . rawurlencode($page) : '');
        $json = yt_get($url);
        $data = $json ? json_decode($json, true) : null;
        if (!is_array($data) || !isset($data['items'])) {
            break;
        }
        foreach ($data['items'] as $it) {
            $s = $it['snippet'] ?? [];
            $id = $s['resourceId']['videoId'] ?? '';
            if ($id !== '') {
                $out[] = ['id' => $id, 'title' => (string) ($s['title'] ?? ''), 'desc' => mb_substr((string) ($s['description'] ?? ''), 0, 600),
                          'date' => substr((string) ($s['publishedAt'] ?? ''), 0, 10)];
            }
        }
        $page = (string) ($data['nextPageToken'] ?? '');
        if ($page === '') {
            break;
        }
    }
    return $out;
}

function yt_from_feed(): array
{
    $xml = yt_get('https://www.youtube.com/feeds/videos.xml?channel_id=' . TA_YT_CHANNEL);
    if ($xml === null) {
        return [];
    }
    $prev = libxml_use_internal_errors(true);
    $feed = simplexml_load_string($xml);
    libxml_use_internal_errors($prev);
    if ($feed === false) {
        return [];
    }
    $out = [];
    foreach ($feed->entry as $e) {
        $yt = $e->children('http://www.youtube.com/xml/schemas/2015');
        $media = $e->children('http://search.yahoo.com/mrss/');
        $desc = isset($media->group) ? (string) $media->group->description : '';
        $out[] = ['id' => (string) $yt->videoId, 'title' => (string) $e->title, 'desc' => mb_substr($desc, 0, 600),
                  'date' => substr((string) $e->published, 0, 10)];
    }
    return $out;
}

/**
 * The website shows educational videos only. A title must name a treatment or health topic,
 * and must not look like a celebration or team-fun video. Titles only: descriptions repeat clinic boilerplate.
 */
function yt_is_educational(array $v): bool
{
    $t = (string) ($v['title'] ?? '');
    $fun = '/secret\s*santa|santa|christmas|diwali|holi\b|new year|birthday|celebrat|party|festiv|dance|fun\b|game|challenge|prank|trend|office|team|behind the scenes|\bbts\b|vlog|outing|anniversary|women.?s day|doctor.?s day/iu';
    $edu = '/surger|surgeon explain|rhinoplast|nose|lipo|gyn[ae]+comastia|breast|hair|transplant|tummy|abdomino|face\s*lift|eyelid|blepharo|botox|filler|laser|skin|scar|acne|pigment|recovery|procedure|implant|lip\b|chin|jaw|fat\b|weight|treatment|myth|explain|googled|faq|before (and|&) after|consult|anaesthe|anesthe|safe/iu';
    return !preg_match($fun, $t) && preg_match($edu, $t) === 1;
}

$cache = sys_get_temp_dir() . '/ta-youtube-edu.json';
if (is_file($cache) && filemtime($cache) > time() - 21600) {
    readfile($cache);
    exit;
}

$key = getenv('YOUTUBE_API_KEY');
$videos = ($key !== false && $key !== '') ? yt_from_api($key) : [];
$source = 'api';
if ($videos === []) {
    $videos = yt_from_feed();
    $source = 'feed';
}

$videos = array_values(array_filter($videos, 'yt_is_educational'));

$json = json_encode(['source' => $source, 'channel' => 'https://www.youtube.com/@trueartis.official', 'videos' => $videos],
    JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
if ($videos !== []) {
    @file_put_contents($cache, $json);
}
echo $json;

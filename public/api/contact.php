<?php
// Contact form handler. Emails each message to the studio and adds it to the private Google
// Sheet. Secrets live in _private/contact-config.php on the server, never in this repo.
declare(strict_types=1);
header('Content-Type: application/json; charset=utf-8');
header('X-Robots-Tag: noindex');
header('Cache-Control: no-store');

function done(int $code, array $body): void { http_response_code($code); echo json_encode($body); exit; }

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') done(405, ['ok' => false]);

// Config lives outside the website folder, in domains/soyestudio.com/private, so deploys
// can't remove it and the web can't reach it. The live site and staging share it.
$config = null; $privateDir = '';
foreach ([__DIR__ . '/../../private', __DIR__ . '/../../../private'] as $dir) {
  if (is_file($dir . '/contact-config.php')) { $config = require $dir . '/contact-config.php'; $privateDir = $dir; break; }
}
if (!is_array($config)) done(500, ['ok' => false]);

// Only accept posts sent from our own pages.
$allowed = ['soyestudio.com', 'www.soyestudio.com', 'staging.soyestudio.com'];
$origin = parse_url($_SERVER['HTTP_ORIGIN'] ?? $_SERVER['HTTP_REFERER'] ?? '', PHP_URL_HOST);
$allowed = array_merge($allowed, (array) ($config['extra_hosts'] ?? []));
if (!in_array($origin, $allowed, true)) done(403, ['ok' => false]);

// Bots: a hidden field people never fill in, and forms sent within 3 seconds of loading.
if (($_POST['website'] ?? '') !== '') done(200, ['ok' => true]);
$started = (int) ($_POST['started'] ?? 0);
if ($started <= 0 || (time() * 1000 - $started) < 3000) done(400, ['ok' => false, 'error' => 'too_fast']);

// At most 5 messages an hour from one visitor. Only a salted hash of the IP is kept, for an hour.
$dir = $privateDir . '/rate';
if (!is_dir($dir)) @mkdir($dir, 0700, true);
$key = $dir . '/' . hash('sha256', ($config['sheet_secret'] ?? '') . ($_SERVER['REMOTE_ADDR'] ?? ''));
$hits = array_filter(is_file($key) ? (array) json_decode((string) file_get_contents($key), true) : [], fn($t) => $t > time() - 3600);
if (count($hits) >= 5) done(429, ['ok' => false, 'error' => 'rate']);
$hits[] = time();
@file_put_contents($key, json_encode(array_values($hits)), LOCK_EX);
foreach (glob($dir . '/*') ?: [] as $f) if (filemtime($f) < time() - 3600) @unlink($f);

function field(string $name, int $max): string {
  $v = trim((string) ($_POST[$name] ?? ''));
  $v = preg_replace('/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/u', '', $v) ?? '';
  return mb_substr($v, 0, $max);
}
$f = [
  'first_name' => field('first_name', 80),
  'last_name'  => field('last_name', 80),
  'email'      => field('email', 254),
  'topic'      => field('topic', 200),
  'message'    => field('message', 5000),
  'page'       => field('page', 200),
  'updates'    => !empty($_POST['updates']),
];
if ($f['first_name'] === '' || $f['topic'] === '' || !filter_var($f['email'], FILTER_VALIDATE_EMAIL)) {
  done(422, ['ok' => false, 'error' => 'invalid']);
}

// 1. Google Sheet
$sheetOk = false; $ref = '';
if (!empty($config['sheet_url']) && !empty($config['sheet_secret'])) {
  $ch = curl_init($config['sheet_url']);
  curl_setopt_array($ch, [
    CURLOPT_POST => true,
    CURLOPT_POSTFIELDS => json_encode($f + ['secret' => $config['sheet_secret']]),
    CURLOPT_HTTPHEADER => ['Content-Type: application/json'],
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_FOLLOWLOCATION => true,
    CURLOPT_TIMEOUT => 15,
  ]);
  $res = json_decode((string) curl_exec($ch), true);
  curl_close($ch);
  $sheetOk = !empty($res['ok']);
  $ref = (string) ($res['ref'] ?? '');
}

// 2. Email to the studio. Header values are stripped of line breaks.
$clean = fn(string $s) => str_replace(["\r", "\n"], ' ', $s);
$to = $config['mail_to'] ?? 'info@soyestudio.com';
$name = trim($f['first_name'] . ' ' . $f['last_name']);
$subject = '=?UTF-8?B?' . base64_encode($clean('Website enquiry from ' . $name . ($ref ? " ($ref)" : ''))) . '?=';
$body = "Name: $name\nEmail: {$f['email']}\nWhat can we help with: {$f['topic']}\nWants updates: " . ($f['updates'] ? 'Yes' : 'No')
  . "\nPage: {$f['page']}\n" . ($ref ? "Reference: $ref\n" : '') . "\n{$f['message']}\n";
$headers = implode("\r\n", [
  'From: Soye Studio website <' . ($config['mail_from'] ?? 'no-reply@soyestudio.com') . '>',
  'Reply-To: ' . $clean($f['email']),
  'Content-Type: text/plain; charset=UTF-8',
]);
$mailOk = @mail($to, $subject, $body, $headers);

if (!$sheetOk && !$mailOk) done(502, ['ok' => false]);
done(200, ['ok' => true]);

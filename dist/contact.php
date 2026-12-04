<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');
header('Referrer-Policy: no-referrer');
header('Cache-Control: no-store');

function reply(int $status, bool $ok): void {
    http_response_code($status);
    echo json_encode(['ok' => $ok], JSON_UNESCAPED_UNICODE);
    exit;
}

function length_of(string $value): int {
    return function_exists('mb_strlen') ? mb_strlen($value) : strlen($value);
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    reply(405, false);
}

if (trim((string)($_POST['website'] ?? '')) !== '') {
    reply(200, true);
}

$name = trim(str_replace("\0", '', (string)($_POST['name'] ?? '')));
$email = trim(str_replace("\0", '', (string)($_POST['email'] ?? '')));
$message = trim(str_replace("\0", '', (string)($_POST['message'] ?? '')));

if ($name === '' || $email === '' || $message === '') {
    reply(422, false);
}
if (preg_match('/[\r\n]/', $name) || preg_match('/[\r\n]/', $email)) {
    reply(422, false);
}
if (!filter_var($email, FILTER_VALIDATE_EMAIL) || length_of($name) > 120 || length_of($email) > 180 || length_of($message) > 4000) {
    reply(422, false);
}

$to = 'info@fara-farda.com';
$subject = '=?UTF-8?B?' . base64_encode('پیام جدید از وب‌سایت') . '?=';
$body = "نام: {$name}\r\nایمیل فرستنده: {$email}\r\n\r\n{$message}\r\n";
$headers = implode("\r\n", [
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'Content-Transfer-Encoding: 8bit',
    'From: FARA Website <info@fara-farda.com>',
    'Reply-To: ' . $email,
]);
$sent = PHP_OS_FAMILY === 'Windows'
    ? @mail($to, $subject, $body, $headers)
    : @mail($to, $subject, $body, $headers, '-f info@fara-farda.com');

reply($sent ? 200 : 500, (bool)$sent);

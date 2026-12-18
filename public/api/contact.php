<?php
declare(strict_types=1);

ini_set('display_errors', '0'); // warnings must not break the JSON reply
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');

/* CORS: only needed for local development (Next on :3000 or :3001, PHP on :8000) */
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
$devOrigins = ['http://localhost:3000', 'http://127.0.0.1:3000', 'http://localhost:3001', 'http://127.0.0.1:3001'];
if (in_array($origin, $devOrigins, true)) {
    header('Access-Control-Allow-Origin: ' . $origin);
    header('Vary: Origin');
}

function respond(int $status, bool $success, string $message, array $errors = []): void
{
    http_response_code($status);
    echo json_encode(['success' => $success, 'message' => $message, 'errors' => (object) $errors]);
    exit;
}

function field(string $key): string
{
    $value = $_POST[$key] ?? '';
    return is_string($value) ? trim($value) : '';
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    respond(405, false, 'Method not allowed.');
}

/* Honeypot: real visitors never see or fill this field */
if (field('website') !== '') {
    respond(200, true, 'Thank you. Your enquiry has been sent.');
}

/* ---------- Validation ---------- */
$name     = preg_replace('/\s+/', ' ', field('name'));
$email    = field('email');
$interest = field('interest');
$message  = str_replace("\r\n", "\n", field('message'));
$interests = ['Software Development', 'HR Consulting', 'Payroll Management', 'Other'];
$errors = [];

// Letters, spaces and . ' - only, so the auto-reply cannot carry links
if (!preg_match("/^[\p{L}\p{M} .'’-]{2,80}$/u", $name) || preg_match('/\p{L}\.\p{L}{2,}/u', $name)) {
    $errors['name'] = 'Enter your name (2 to 80 letters).';
}

$domain = substr((string) strrchr($email, '@'), 1);
if (strlen($email) > 254 || !filter_var($email, FILTER_VALIDATE_EMAIL) || strpos($domain, '.') === false) {
    $errors['email'] = 'Enter a valid email address, e.g. name@company.com.';
} elseif (function_exists('checkdnsrr') && !checkdnsrr($domain . '.', 'MX') && !checkdnsrr($domain . '.', 'A')) {
    $errors['email'] = 'This email domain does not seem to exist.';
}

if (!in_array($interest, $interests, true)) {
    $errors['interest'] = 'Choose an option from the list.';
}

$length = function_exists('mb_strlen') ? mb_strlen($message, 'UTF-8') : strlen($message);
if ($length < 10 || $length > 3000) {
    $errors['message'] = 'Message must be 10 to 3000 characters.';
}

if ($errors) {
    respond(422, false, 'Please correct the highlighted fields.', $errors);
}

/* ---------- Configuration (kept OUTSIDE the web root) ---------- */
$configFile = dirname($_SERVER['DOCUMENT_ROOT']) . '/mail-config.php';
if (!is_file($configFile)) {
    error_log('Contact form: missing ' . $configFile);
    respond(500, false, 'The form is not available right now. Please email us directly.');
}
$config = require $configFile;

foreach (['AZURE_TENANT_ID', 'AZURE_CLIENT_ID', 'AZURE_CLIENT_SECRET', 'AZURE_SENDER_EMAIL', 'CONTACT_TO_EMAIL'] as $key) {
    if (!is_array($config) || empty($config[$key]) || str_contains((string) $config[$key], 'XXXX')) {
        error_log("Contact form: mail-config.php is missing a value for $key");
        respond(500, false, 'The form is not available right now. Please email us directly.');
    }
}
if (!function_exists('curl_init')) {
    error_log('Contact form: the PHP curl extension is not enabled (php.ini: extension=curl)');
    respond(500, false, 'The form is not available right now. Please email us directly.');
}

/* ---------- Rate limits ----------
   - 5 enquiries per visitor (IP) per 10 minutes
   - 3 auto-replies per email address per day, so the form can't be used
     to flood someone else's inbox with our confirmation emails */
function rateLimited(string $key, int $max, int $seconds): bool
{
    $file = sys_get_temp_dir() . '/contact_' . hash('sha256', $key);
    $handle = @fopen($file, 'c+');
    if (!$handle) {
        return false;
    }
    flock($handle, LOCK_EX);
    $hits = json_decode((string) stream_get_contents($handle), true) ?: [];
    $hits = array_values(array_filter($hits, function ($time) use ($seconds) {
        return $time > time() - $seconds;
    }));
    $blocked = count($hits) >= $max;
    if (!$blocked) {
        $hits[] = time();
    }
    ftruncate($handle, 0);
    rewind($handle);
    fwrite($handle, json_encode($hits));
    fclose($handle);
    return $blocked;
}

if (rateLimited('ip:' . ($_SERVER['REMOTE_ADDR'] ?? ''), 5, 600)) {
    respond(429, false, 'Too many requests. Please try again in a few minutes.');
}
if (rateLimited('to:' . strtolower($email), 3, 86400)) {
    respond(429, false, 'We have already received enquiries from this email today. Our team will be in touch soon.');
}

/* ---------- Email via Microsoft Graph ---------- */
function httpPost(string $url, array $headers, string $body): array
{
    $curl = curl_init($url);
    curl_setopt_array($curl, [
        CURLOPT_POST           => true,
        CURLOPT_HTTPHEADER     => $headers,
        CURLOPT_POSTFIELDS     => $body,
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_TIMEOUT        => 15,
    ]);
    $response = curl_exec($curl);
    $status = (int) curl_getinfo($curl, CURLINFO_HTTP_CODE);
    if ($response === false) {
        throw new RuntimeException('cURL: ' . curl_error($curl));
    }
    curl_close($curl);
    return [$status, (string) $response];
}

function accessToken(array $config): string
{
    [$status, $response] = httpPost(
        'https://login.microsoftonline.com/' . rawurlencode($config['AZURE_TENANT_ID']) . '/oauth2/v2.0/token',
        ['Content-Type: application/x-www-form-urlencoded'],
        http_build_query([
            'client_id'     => $config['AZURE_CLIENT_ID'],
            'client_secret' => $config['AZURE_CLIENT_SECRET'],
            'scope'         => 'https://graph.microsoft.com/.default',
            'grant_type'    => 'client_credentials',
        ], '', '&')
    );
    $data = json_decode($response, true);
    if ($status !== 200 || empty($data['access_token'])) {
        throw new RuntimeException("Token request failed ($status): " . ($data['error_description'] ?? $response));
    }
    return $data['access_token'];
}

function sendMail(array $config, string $token, string $to, string $replyTo, string $subject, string $text): void
{
    [$status, $response] = httpPost(
        'https://graph.microsoft.com/v1.0/users/' . rawurlencode($config['AZURE_SENDER_EMAIL']) . '/sendMail',
        ['Authorization: Bearer ' . $token, 'Content-Type: application/json'],
        json_encode([
            'message' => [
                'subject'      => $subject,
                'body'         => ['contentType' => 'Text', 'content' => $text],
                'toRecipients' => [['emailAddress' => ['address' => $to]]],
                'replyTo'      => [['emailAddress' => ['address' => $replyTo]]],
            ],
        ])
    );
    if ($status !== 202) { // Graph answers 202 Accepted on success
        throw new RuntimeException("sendMail failed ($status): $response");
    }
}

/* 1. Notify the company */
try {
    $token = accessToken($config);
    sendMail(
        $config,
        $token,
        $config['CONTACT_TO_EMAIL'],
        $email, // "Reply" goes straight to the visitor
        "Website enquiry: $interest - $name",
        "Name: $name\nEmail: $email\nInterest: $interest\n\nMessage:\n$message\n"
    );
} catch (\Throwable $e) {
    error_log('Contact form (company mail): ' . $e->getMessage());
    respond(502, false, 'We could not send your enquiry. Please try again or email us directly.');
}

/* 2. Auto-reply to the visitor */
try {
    sendMail(
        $config,
        $token,
        $email,
        $config['CONTACT_TO_EMAIL'],
        'We have received your enquiry | PrimeSource',
        "Hello $name,\n\nThank you for contacting PrimeSource Consulting LLP about $interest. "
            . "We have received your enquiry and our team will get back to you soon.\n\n"
            . "Regards,\nPrimeSource Consulting LLP\n+91 91502 80269"
    );
} catch (\Throwable $e) {
    error_log('Contact form (auto-reply): ' . $e->getMessage());
    // The enquiry reached the company, so do not ask the visitor to resend it
    respond(200, true, 'Your enquiry has been received, but we could not send a confirmation email.');
}

respond(200, true, 'Thank you! Your enquiry has been sent. Please check your email for our confirmation.');
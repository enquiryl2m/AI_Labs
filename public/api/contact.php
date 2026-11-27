<?php

declare(strict_types=1);

use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception as PHPMailerException;

$bootstrapPath = null;
foreach ([dirname(__DIR__, 3), dirname(__DIR__, 2)] as $privateRoot) {
    $candidate = $privateRoot . DIRECTORY_SEPARATOR . 'php' . DIRECTORY_SEPARATOR . 'bootstrap.php';
    if (is_file($candidate)) {
        $bootstrapPath = $candidate;
        break;
    }
}
if ($bootstrapPath === null) {
    error_log('Contact API is missing php/bootstrap.php outside the website document root.');
    http_response_code(503);
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode(['error' => 'The contact service is not configured.']);
    exit;
}
require $bootstrapPath;

header_remove('X-Powered-By');
configureApiCors();

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST, OPTIONS');
    apiJsonResponse(405, ['error' => 'Method not allowed.']);
}

$rateLimit = consumeContactRateLimit();
if ($rateLimit === null) {
    apiJsonResponse(503, ['error' => 'The contact service is temporarily unavailable. Please try again later.']);
}
if (!$rateLimit) {
    apiJsonResponse(429, ['error' => 'Too many enquiries. Please try again later.']);
}

$contentType = $_SERVER['CONTENT_TYPE'] ?? '';
if (stripos($contentType, 'application/json') !== 0) {
    apiJsonResponse(400, ['error' => 'Please submit a valid enquiry.']);
}

$contentLength = $_SERVER['CONTENT_LENGTH'] ?? '';
if (ctype_digit($contentLength) && (int) $contentLength > 10240) {
    apiJsonResponse(413, ['error' => 'The submitted form is too large.']);
}

$rawBody = file_get_contents('php://input', false, null, 0, 10241);
if ($rawBody === false) {
    apiJsonResponse(400, ['error' => 'Please submit a valid enquiry.']);
}
if (strlen($rawBody) > 10240) {
    apiJsonResponse(413, ['error' => 'The submitted form is too large.']);
}

try {
    $body = json_decode($rawBody, true, 512, JSON_THROW_ON_ERROR);
} catch (JsonException) {
    apiJsonResponse(400, ['error' => 'Please submit a valid enquiry.']);
}
if (!is_array($body) || array_is_list($body)) {
    apiJsonResponse(400, ['error' => 'Please submit a valid enquiry.']);
}

$website = $body['website'] ?? null;
if (is_string($website) && trim($website) !== '') {
    apiJsonResponse(200, ['message' => 'Enquiry received.']);
}

$allowedOrganisationTypes = [
    'College or university',
    'Training institute',
    'Industry partner',
    'Learner',
    'Other',
];
$organisationType = $body['organisationType'] ?? null;
$name = isset($body['name']) && is_string($body['name']) ? trim($body['name']) : '';
$email = isset($body['email']) && is_string($body['email']) ? trim($body['email']) : '';
$organisation = isset($body['organisation']) && is_string($body['organisation'])
    ? trim($body['organisation'])
    : '';
$message = isset($body['message']) && is_string($body['message']) ? trim($body['message']) : '';

if (
    !is_string($organisationType) ||
    !in_array($organisationType, $allowedOrganisationTypes, true) ||
    $name === '' ||
    strlen($name) > 150 ||
    strlen($email) > 254 ||
    filter_var($email, FILTER_VALIDATE_EMAIL) === false ||
    $organisation === '' ||
    strlen($organisation) > 200 ||
    $message === '' ||
    strlen($message) > 5000
) {
    apiJsonResponse(400, ['error' => 'Please check the form and try again.']);
}

$smtpHost = apiEnv('SMTP_HOST', '');
$smtpUser = apiEnv('SMTP_USER', '');
$smtpPass = apiEnv('SMTP_PASS', '');
$smtpFrom = apiEnv('SMTP_FROM', '');
$smtpPort = filter_var(apiEnv('SMTP_PORT', '587'), FILTER_VALIDATE_INT);
$recipient = apiEnv('CONTACT_TO', 'bb-scientist-a@l2mrail.com');
if (
    $smtpHost === '' ||
    $smtpUser === '' ||
    $smtpPass === '' ||
    $smtpPort === false ||
    $smtpPort < 1 ||
    $smtpPort > 65535 ||
    filter_var($smtpFrom, FILTER_VALIDATE_EMAIL) === false ||
    filter_var($recipient, FILTER_VALIDATE_EMAIL) === false
) {
    error_log('Cannot send contact form email: configure valid SMTP and recipient settings.');
    apiJsonResponse(503, [
        'error' => 'The email service is temporarily unavailable. Please try again later.',
    ]);
}

try {
    $mailer = new PHPMailer(true);
    $mailer->isSMTP();
    $mailer->Host = $smtpHost;
    $mailer->SMTPAuth = true;
    $mailer->Username = $smtpUser;
    $mailer->Password = $smtpPass;
    $mailer->Port = $smtpPort;
    $mailer->SMTPSecure = apiEnv('SMTP_SECURE', 'false') === 'true'
        ? PHPMailer::ENCRYPTION_SMTPS
        : PHPMailer::ENCRYPTION_STARTTLS;
    $mailer->Timeout = 15;
    $mailer->CharSet = PHPMailer::CHARSET_UTF8;
    $mailer->setFrom($smtpFrom, 'AI Labs Website');
    $mailer->addAddress($recipient);
    $mailer->addReplyTo($email, $name);
    $mailer->isHTML(false);
    $mailer->Subject = 'New website contact form enquiry';
    $mailer->Body = implode("\n", [
        'A new enquiry was submitted on the AI Labs website.',
        '',
        "Organisation type: {$organisationType}",
        "Name: {$name}",
        "Email: {$email}",
        "Organisation: {$organisation}",
        '',
        'Message:',
        $message,
    ]);
    $mailer->send();
} catch (PHPMailerException $error) {
    error_log('Failed to send contact form email: ' . $error->getMessage());
    apiJsonResponse(502, [
        'error' => 'We could not send your enquiry right now. Please try again shortly.',
    ]);
}

apiJsonResponse(200, ['message' => 'Enquiry sent.']);

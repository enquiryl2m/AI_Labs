<?php

declare(strict_types=1);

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

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'GET') {
    header('Allow: GET, OPTIONS');
    apiJsonResponse(405, ['error' => 'Method not allowed.']);
}

apiJsonResponse(200, [
    'status' => 'OK',
    'message' => 'AI Labs backend is running.',
]);

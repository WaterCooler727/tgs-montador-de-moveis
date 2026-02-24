<?php
define('API_SECRET', 'tgs-api-secreto-2024');
define('DATA_DIR', __DIR__ . '/data/');

header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization');
header('Content-Type: application/json; charset=utf-8');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

$allowed = ['projects', 'testimonials', 'faqs', 'settings', 'wrap-projects', 'wrap-colors'];
$resource = $_GET['resource'] ?? '';

if (!in_array($resource, $allowed)) {
    http_response_code(400);
    echo json_encode(['error' => 'Recurso inválido: ' . $resource]);
    exit;
}

$filepath = DATA_DIR . $resource . '.json';

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    if (!file_exists($filepath)) {
        echo 'null';
        exit;
    }
    echo file_get_contents($filepath);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $auth = $_SERVER['HTTP_AUTHORIZATION'] ?? '';
    if ($auth !== 'Bearer ' . API_SECRET) {
        http_response_code(401);
        echo json_encode(['error' => 'Não autorizado']);
        exit;
    }

    $body = file_get_contents('php://input');
    $decoded = json_decode($body);
    if ($decoded === null && json_last_error() !== JSON_ERROR_NONE) {
        http_response_code(400);
        echo json_encode(['error' => 'JSON inválido']);
        exit;
    }

    if (!is_dir(DATA_DIR)) {
        mkdir(DATA_DIR, 0755, true);
    }

    $pretty = json_encode($decoded, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE);
    if (file_put_contents($filepath, $pretty) === false) {
        http_response_code(500);
        echo json_encode(['error' => 'Falha ao salvar arquivo. Verifique as permissões da pasta data/']);
        exit;
    }

    echo json_encode(['success' => true]);
    exit;
}

http_response_code(405);
echo json_encode(['error' => 'Método não permitido']);

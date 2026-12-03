<?php
session_start();
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store, no-cache, must-revalidate, max-age=0');
require_once __DIR__ . '/../config.php';

$input = json_decode(file_get_contents('php://input'), true) ?: [];
$action = $input['action'] ?? '';
$key = (string)($input['key'] ?? '');
$sharedKeys = ['users', 'menuItems', 'orders', 'initialized'];
$allowedKeys = array_merge($sharedKeys, ['currentUser', 'cart', 'selectedItem', 'lastOrderId']);

if (!in_array($key, $allowedKeys, true) && !in_array($action, ['keys', 'clear'], true)) {
    http_response_code(400);
    echo json_encode(['error' => 'Unsupported storage key.']);
    exit;
}
$scope = in_array($key, $sharedKeys, true) ? 'global' : 'session:' . session_id();

try {
    if ($action === 'get') {
        $stmt = $pdo->prepare('SELECT value_text FROM app_storage WHERE scope_id = ? AND key_name = ? LIMIT 1');
        $stmt->execute([$scope, $key]);
        $row = $stmt->fetch();
        echo json_encode(['value' => $row ? $row['value_text'] : null]);
    } elseif ($action === 'set') {
        $value = $input['value'] ?? '';
        if (!is_string($value)) $value = (string)$value;
        $stmt = $pdo->prepare('INSERT INTO app_storage (scope_id, key_name, value_text) VALUES (?, ?, ?) ON DUPLICATE KEY UPDATE value_text = VALUES(value_text), updated_at = CURRENT_TIMESTAMP');
        $stmt->execute([$scope, $key, $value]);
        echo json_encode(['success' => true]);
    } elseif ($action === 'remove') {
        $stmt = $pdo->prepare('DELETE FROM app_storage WHERE scope_id = ? AND key_name = ?');
        $stmt->execute([$scope, $key]);
        echo json_encode(['success' => true]);
    } elseif ($action === 'keys') {
        $stmt = $pdo->prepare('SELECT key_name FROM app_storage WHERE scope_id = ? ORDER BY key_name');
        $stmt->execute(['global']);
        $global = $stmt->fetchAll(PDO::FETCH_COLUMN);
        $stmt->execute(['session:' . session_id()]);
        $local = $stmt->fetchAll(PDO::FETCH_COLUMN);
        echo json_encode(['keys' => array_values(array_unique(array_merge($global, $local)))]);
    } elseif ($action === 'clear') {
        $stmt = $pdo->prepare('DELETE FROM app_storage WHERE scope_id = ?');
        $stmt->execute(['session:' . session_id()]);
        echo json_encode(['success' => true]);
    } else {
        http_response_code(400);
        echo json_encode(['error' => 'Invalid storage action.']);
    }
} catch (Throwable $e) {
    http_response_code(500);
    echo json_encode(['error' => 'Storage operation failed: ' . $e->getMessage()]);
}

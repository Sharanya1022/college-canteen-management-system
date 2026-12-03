<?php
// Database connection for the original College Canteen frontend.
$DB_HOST = 'localhost';
$DB_NAME = 'canteen_db';
$DB_USER = 'root';
$DB_PASS = '';

try {
    $pdo = new PDO(
        "mysql:host={$DB_HOST};dbname={$DB_NAME};charset=utf8mb4",
        $DB_USER,
        $DB_PASS,
        [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
         PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
         PDO::ATTR_EMULATE_PREPARES => false]
    );
} catch (PDOException $e) {
    http_response_code(500);
    if (basename($_SERVER['SCRIPT_NAME'] ?? '') === 'setup.php') {
        die('Database connection failed. Check MySQL is running and database canteen_db exists. Details: ' . htmlspecialchars($e->getMessage()));
    }
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode(['error' => 'Database connection failed. Import schema.sql and check config.php.']);
    exit;
}

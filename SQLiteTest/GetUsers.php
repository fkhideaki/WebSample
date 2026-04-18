<?php
header('Content-Type: application/json; charset=utf-8');

try {
    $dbFile = __DIR__ . '/TestDB.sqlite';
    $pdo = new PDO('sqlite:' . $dbFile);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

    $stmt = $pdo->query('SELECT id, name FROM Users');
    $users = $stmt->fetchAll(PDO::FETCH_ASSOC);

    echo json_encode($users, JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT);
} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode([
        'error' => 'error',
        'message' => $e->getMessage(),
    ],
    JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT);
}

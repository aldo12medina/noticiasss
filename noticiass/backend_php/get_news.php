<?php
// get_news.php - devuelve JSON con las noticias
include 'db.php';

try {
    $stmt = $pdo->query('SELECT id, title, content, image_url, created_at FROM news ORDER BY id DESC');
    $news = $stmt->fetchAll();
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode($news);
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(['error' => $e->getMessage()]);
}

?>

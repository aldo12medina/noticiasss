<?php
// get_news_by_id.php - obtiene una noticia por ID
include 'db.php';

$id = isset($_GET['id']) ? intval($_GET['id']) : null;

if (!$id) {
    http_response_code(400);
    echo json_encode(['error' => 'id parameter required']);
    exit;
}

try {
    $stmt = $pdo->prepare('SELECT id, title, content, image_url, created_at FROM news WHERE id = :id');
    $stmt->execute([':id' => $id]);
    $news = $stmt->fetch();
    
    if (!$news) {
        http_response_code(404);
        echo json_encode(['error' => 'news not found']);
    } else {
        header('Content-Type: application/json; charset=utf-8');
        echo json_encode($news);
    }
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(['error' => $e->getMessage()]);
}

?>

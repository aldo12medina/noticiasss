<?php
// edit_news.php - actualiza una noticia existente
include 'db.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['error' => 'Method not allowed']);
    exit;
}

$id = isset($_POST['id']) ? intval($_POST['id']) : null;
$title = isset($_POST['title']) ? trim($_POST['title']) : null;
$content = isset($_POST['content']) ? trim($_POST['content']) : null;
$image_url = isset($_POST['image_url']) ? trim($_POST['image_url']) : null;

if (!$id || !$title || !$content) {
    http_response_code(400);
    echo json_encode(['error' => 'id, title and content are required']);
    exit;
}

try {
    $stmt = $pdo->prepare('UPDATE news SET title = :title, content = :content, image_url = :image_url WHERE id = :id');
    $result = $stmt->execute([':id' => $id, ':title' => $title, ':content' => $content, ':image_url' => $image_url]);
    
    if ($stmt->rowCount() > 0) {
        echo json_encode(['success' => true, 'id' => $id]);
    } else {
        http_response_code(404);
        echo json_encode(['error' => 'news not found or no changes']);
    }
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(['error' => $e->getMessage()]);
}

?>

<?php
// create_news.php - recibe POST (title, content, image_url) y guarda una noticia
include 'db.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['error' => 'Method not allowed']);
    exit;
}

$title = isset($_POST['title']) ? trim($_POST['title']) : null;
$content = isset($_POST['content']) ? trim($_POST['content']) : null;
$image_url = isset($_POST['image_url']) ? trim($_POST['image_url']) : null;

if (!$title || !$content) {
    http_response_code(400);
    echo json_encode(['error' => 'title and content are required']);
    exit;
}

try {
    $stmt = $pdo->prepare('INSERT INTO news (title, content, image_url) VALUES (:title, :content, :image_url)');
    $stmt->execute([':title' => $title, ':content' => $content, ':image_url' => $image_url]);
    echo json_encode(['success' => true, 'id' => $pdo->lastInsertId()]);
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(['error' => $e->getMessage()]);
}

?>

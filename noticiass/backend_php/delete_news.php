<?php
// delete_news.php - elimina una noticia
include 'db.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['error' => 'Method not allowed']);
    exit;
}

$id = isset($_POST['id']) ? intval($_POST['id']) : null;

if (!$id) {
    http_response_code(400);
    echo json_encode(['error' => 'id parameter required']);
    exit;
}

try {
    $stmt = $pdo->prepare('DELETE FROM news WHERE id = :id');
    $stmt->execute([':id' => $id]);
    
    if ($stmt->rowCount() > 0) {
        echo json_encode(['success' => true, 'id' => $id]);
    } else {
        http_response_code(404);
        echo json_encode(['error' => 'news not found']);
    }
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(['error' => $e->getMessage()]);
}

?>

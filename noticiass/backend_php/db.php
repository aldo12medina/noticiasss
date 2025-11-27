<?php
// db.php - configura la conexión a la base de datos
// Copia este archivo dentro de C:/xampp/htdocs/noticiass_api/ y actualiza las credenciales

header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");

$DB_HOST = 'localhost';
$DB_NAME = 'noticias_db';
$DB_USER = 'root';
$DB_PASS = ''; // cambia la contraseña si tu MySQL la tiene

try {
    $pdo = new PDO("mysql:host=$DB_HOST;dbname=$DB_NAME;charset=utf8mb4", $DB_USER, $DB_PASS, [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
    ]);
} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode(["error" => "DB connection failed: " . $e->getMessage()]);
    exit;
}

?>

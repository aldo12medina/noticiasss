-- SQL para crear la base de datos y la tabla de noticias
-- Ejecútalo en phpMyAdmin o desde MySQL:

CREATE DATABASE IF NOT EXISTS noticias_db DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE noticias_db;

CREATE TABLE IF NOT EXISTS news (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  content TEXT NOT NULL,
  image_url VARCHAR(512) DEFAULT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Usuario ejemplo (opcional): crea un usuario limitado y dale permisos sobre la base de datos
-- GRANT ALL PRIVILEGES ON noticias_db.* TO 'noticias_user'@'localhost' IDENTIFIED BY 'tu_password';

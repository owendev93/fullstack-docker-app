-- Script de inicialización de la base de datos
-- Este script se ejecuta automáticamente cuando se crea el contenedor por primera vez

-- Crear la base de datos si no existe
CREATE DATABASE IF NOT EXISTS app;

-- Usar la base de datos
USE app;

-- Crear tabla de ejemplo para proyectos
CREATE TABLE IF NOT EXISTS projects (
    id INT AUTO_INCREMENT PRIMARY KEY,
    student_name VARCHAR(255) NOT NULL,
    project_name VARCHAR(255) NOT NULL,
    project_url VARCHAR(255),
    project_description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Insertar datos de ejemplo
INSERT INTO projects (student_name, project_name, project_url, project_description) 
VALUES (
    'Owen Puerta Sauto',
    'App Ejemplo Docker',
    'http://localhost:3000/',
    'Este pequeño proyecto para la Actividad #1 de la Asignatura de Contenedores'
);

-- Crear tabla de usuarios de ejemplo
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(100) NOT NULL UNIQUE,
    email VARCHAR(255) NOT NULL UNIQUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insertar usuarios de ejemplo
INSERT INTO users (username, email) VALUES 
    ('owendev93', 'owen@example.com'),
    ('admin', 'admin@example.com');

-- Otorgar permisos al usuario de la aplicación
GRANT ALL PRIVILEGES ON app.* TO 'appuser'@'%';
FLUSH PRIVILEGES;

-- Mostrar las tablas creadas
SHOW TABLES;

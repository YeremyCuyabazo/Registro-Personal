CREATE DATABASE IF NOT EXISTS registro_personas
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE registro_personas;

CREATE TABLE IF NOT EXISTS personas (
    codigo INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(150) NOT NULL,
    edad INT NULL,
    ciudad VARCHAR(100) NULL,
    telefono VARCHAR(30) NULL,
    sexo VARCHAR(20) NULL,
    email VARCHAR(120) NULL,
    fechanac DATE NULL,
    salario DECIMAL(10, 2) NULL,
    profesion VARCHAR(100) NULL
);

INSERT INTO personas (codigo, nombre, edad) VALUES
(1, 'ramon', 34),
(2, 'Rosita Oleira Souza', 22),
(3, 'ROXANA ELZABETH RODRIGUEZ ALVARADO', 45);

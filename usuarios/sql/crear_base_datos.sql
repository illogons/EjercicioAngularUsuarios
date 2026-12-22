-- Opcional: la aplicación crea la base de datos y la tabla al arrancar.
-- Úsalo si prefieres crearlas tú o si te piden entregar el SQL.
CREATE DATABASE IF NOT EXISTS usuariosdb
    CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

USE usuariosdb;

CREATE TABLE IF NOT EXISTS usuarios (
    id         BIGINT        NOT NULL AUTO_INCREMENT,
    first_name VARCHAR(255)  NOT NULL,
    last_name  VARCHAR(255)  NOT NULL,
    email      VARCHAR(255)  NOT NULL,
    image      VARCHAR(2000) NOT NULL,
    username   VARCHAR(255),
    PRIMARY KEY (id)
);

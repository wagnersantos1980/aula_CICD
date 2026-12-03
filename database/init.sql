-- Esquema relacional proposto para a etapa de persistência com MySQL.
CREATE DATABASE IF NOT EXISTS cadastro_clientes;
USE cadastro_clientes;

CREATE TABLE IF NOT EXISTS cliente (
  id_cliente BIGINT AUTO_INCREMENT PRIMARY KEY,
  nome VARCHAR(120) NOT NULL,
  cpf CHAR(11) NOT NULL UNIQUE,
  data_de_nascimento DATE NOT NULL
);

-- ============================================================
--  Project 3: Database Integration — User Management Schema
--  DecodeLabs | Full Stack Development | Batch 2026
-- ============================================================

CREATE DATABASE IF NOT EXISTS user_management_db;
USE user_management_db;

-- Users table
CREATE TABLE IF NOT EXISTS users (
    id          INT AUTO_INCREMENT PRIMARY KEY,
    name        VARCHAR(100)        NOT NULL,
    email       VARCHAR(150)        NOT NULL UNIQUE,
    password    VARCHAR(255)        NOT NULL,
    role        ENUM('admin','user') NOT NULL DEFAULT 'user',
    created_at  TIMESTAMP           NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at  TIMESTAMP           NOT NULL DEFAULT CURRENT_TIMESTAMP
                                    ON UPDATE CURRENT_TIMESTAMP,

    -- Data integrity constraints
    CONSTRAINT chk_email CHECK (email LIKE '%@%.%'),
    CONSTRAINT chk_name  CHECK (CHAR_LENGTH(name) >= 2)
);

-- Index for fast email lookups
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_role  ON users(role);

-- ============================================================
--  Seed data for testing
-- ============================================================
INSERT INTO users (name, email, password, role) VALUES
    ('Alice Admin',  'alice@example.com',   '$2b$10$placeholder_hash_alice',   'admin'),
    ('Bob User',     'bob@example.com',     '$2b$10$placeholder_hash_bob',     'user'),
    ('Carol User',   'carol@example.com',   '$2b$10$placeholder_hash_carol',   'user');

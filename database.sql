CREATE DATABASE IF NOT EXISTS buildx_db;
USE buildx_db;

CREATE TABLE IF NOT EXISTS members (
    sno INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    joining_date DATE NOT NULL,
    duration VARCHAR(20) NOT NULL,
    contact_no VARCHAR(15) NOT NULL,
    batch VARCHAR(20) NOT NULL,
    payment_mode VARCHAR(20) NOT NULL
);

CREATE TABLE IF NOT EXISTS admin (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL
);

-- Insert a default admin. Replace the hash after running your own bcrypt hash if needed.
-- Password for the example admin is: password
INSERT INTO admin (username, password_hash) VALUES ('admin', '$2b$10$u1qz6VZ0q2Qm1Qd0Q1rQ6ev8b9aYvQk9Zy8q9e0QK6vZJzq4K1p2a');

CREATE DATABASE login_system;

USE login_system;

CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

DESCRIBE users;

INSERT INTO users (name, email, password)
VALUES ('Khushi', 'khushi@gmail.com', '123456');

SELECT * FROM users;

SELECT * 
FROM users
WHERE email = 'khushi@gmail.com'
AND password = '123456';
import mysql from 'mysql2/promise'
import dotenv from 'dotenv'

dotenv.config()

const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'bantou',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
})

export default pool

export async function initDatabase() {
  const connection = await mysql.createConnection({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || ''
  })

  await connection.query(`CREATE DATABASE IF NOT EXISTS \`${process.env.DB_NAME || 'bantou'}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`)
  await connection.query(`USE \`${process.env.DB_NAME || 'bantou'}\``)

  await connection.query(`
    CREATE TABLE IF NOT EXISTS users (
      id INT AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(255) NOT NULL,
      email VARCHAR(255) NOT NULL UNIQUE,
      password VARCHAR(255) NOT NULL,
      type ENUM('creator', 'investor', 'donor') DEFAULT 'investor',
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
    )
  `)

  await connection.query(`
    CREATE TABLE IF NOT EXISTS projects (
      id INT AUTO_INCREMENT PRIMARY KEY,
      title VARCHAR(255) NOT NULL,
      description TEXT,
      category VARCHAR(50),
      creator_id INT NOT NULL,
      target_amount DECIMAL(12, 2) DEFAULT 0,
      collected_amount DECIMAL(12, 2) DEFAULT 0,
      backers_count INT DEFAULT 0,
      days_left INT DEFAULT 30,
      status ENUM('active', 'pending', 'completed', 'cancelled') DEFAULT 'pending',
      is_featured BOOLEAN DEFAULT false,
      is_trending BOOLEAN DEFAULT false,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      ends_at TIMESTAMP NULL,
      FOREIGN KEY (creator_id) REFERENCES users(id) ON DELETE CASCADE
    )
  `)

  await connection.query(`
    CREATE TABLE IF NOT EXISTS donations (
      id INT AUTO_INCREMENT PRIMARY KEY,
      user_id INT NULL,
      project_id INT NOT NULL,
      amount DECIMAL(10, 2) NOT NULL,
      message TEXT,
      donor_name VARCHAR(255) DEFAULT NULL,
      donor_email VARCHAR(255) DEFAULT NULL,
      status ENUM('pending', 'completed', 'failed') DEFAULT 'completed',
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL,
      FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE CASCADE
    )
  `)

  await connection.query(`
    CREATE TABLE IF NOT EXISTS investments (
      id INT AUTO_INCREMENT PRIMARY KEY,
      user_id INT NOT NULL,
      project_id INT NOT NULL,
      amount DECIMAL(10, 2) NOT NULL,
      type ENUM('equity', 'royalties', 'loan', 'mix') DEFAULT 'equity',
      duration INT DEFAULT 12,
      status ENUM('pending', 'active', 'completed', 'cancelled') DEFAULT 'pending',
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
      FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE CASCADE
    )
  `)

  await connection.end()
  console.log('Base de données initialisée avec succès')
}

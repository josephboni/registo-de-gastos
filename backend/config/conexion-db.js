const mysql = require('mysql2');

const pool = mysql.createPool({
  host: process.env.DB_HOST || "localhost",
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "",
  port: process.env.DB_PORT || 3306,
  database: process.env.DB_NAME || "gasto",
  ssl: process.env.DB_SSL ? { rejectUnauthorized: false } : undefined,
});

module.exports = pool.promise();
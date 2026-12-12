const mysql = require("mysql2/promise");

const pool = mysql.createPool({
  host: "localhost",
  port: 3306,
  user: "root",          // Cambia por tu usuario de MariaDB en DBeaver
  password: "",          // Cambia por tu contraseña de MariaDB
  database: "registro_personas",
  waitForConnections: true,
  connectionLimit: 10
});

module.exports = pool;

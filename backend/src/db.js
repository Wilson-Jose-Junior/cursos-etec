require("dotenv").config();

const mysql = require("mysql2");

const conexao = mysql.createPool({
    host: process.env.DB_HOST || "localhost",
    port: Number(process.env.DB_PORT || 3306),
    user: process.env.DB_USER || "mysql12",
    password: process.env.DB_PASSWORD || "1234",
    database: process.env.DB_NAME || "curso_etec"
});

module.exports = conexao.promise();

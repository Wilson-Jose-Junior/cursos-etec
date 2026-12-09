require("dotenv").config();

const mysql = require("mysql2");

const conexao = mysql.createPool({
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT),
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: "curso_etec",
    ssl: {
        minVersion: "TLSv1.2"
    }
});

module.exports = conexao.promise();
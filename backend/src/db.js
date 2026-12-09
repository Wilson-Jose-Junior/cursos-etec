const mysql = require("mysql2");

const conexao = mysql.createPool({
    host: "localhost",
    user: "root",
    password: "Tiago28032006",
    database: "curso_etec"
});

module.exports = conexao.promise();
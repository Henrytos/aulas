const express = require("express")
require('dotenv').config(); // carrega o .env
const mysql = require('mysql2/promise');

// Cria a conexão com o Banco de Dados
let connection;

const PORT = process.env.PORT || 3000
const app = express();

app.get("/", async (request, response) => {
    const users = await connection.query("SELECT* FROM users");
    console.log(users)

    return response.status(200).send("hello world")
})

app.listen(PORT, async () => {
    connection = await mysql.createConnection({
        host: process.env.DB_HOST,
        port: process.env.DB_PORT,
        user: process.env.DB_USER,
        password: process.env.DB_PASSWORD,
        database: process.env.DB_NAME,
    });

    console.log(`Server is running on port http://localhost:${PORT}`);
})

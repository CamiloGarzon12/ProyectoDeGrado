require('dotenv').config({ quiet: true });

const mysql = require('mysql2');

const dbConfig = {
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: Number(process.env.DB_PORT),

    waitForConnections: true,
    connectionLimit: 100,
    queueLimit: 0
};

const db = mysql.createPool(dbConfig);

db.getConnection((error, connection) => {
    if (error) {
        console.error("Error de conexión en la nube:", error);
        return;
    }
    console.log("Conectado con éxito a la base de datos local (unimayor)");
    connection.release(); 
});

module.exports = db;
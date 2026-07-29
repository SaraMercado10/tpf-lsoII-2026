const { Pool } = require("pg"); //clase Pool para que no se cree una nueva conexion cada vez que llega una peticion

const pool = new Pool({
    host: "postgres",
    port: 5432,
    user: "postgres",               //usuario administrador
    password: "1234",
    database: "universidad"
});

module.exports = pool; //para que server.js pueda usar la conexion
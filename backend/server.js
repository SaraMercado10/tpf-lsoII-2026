const express = require("express"); //tendra la libreria express
const cors = require("cors"); //para usar la libreria cors
const pool = require("./db");

const app = express(); //app es un objeto que guarda el resultado de express
let personal = [];
let alumnos = [];

pool.query("SELECT NOW()")
    .then(resultado => {
        console.log("Conexión exitosa a PostgreSQL");
        console.log(resultado.rows[0]);
    })
    .catch(error => {
        console.log("Error al conectar con PostgreSQL");
        console.log(error);
    });

app.use(cors()); //que app utilice cors
//cors es para que se pueda usar el backend de otros origenes
app.use(express.json()); //es para convertir a JavaScript el objeto que llega en formato JSON del navegador

app.get("/", (req, res)=>{ //req es request o peticion, es lo que recibe el servidor
                            // y res significa response, es lo que el servidor responde
    res.send("Servidor funcionando");
    //cuando alguien haga get a la ruta /, que responda con el mensaje "Servidor funcionando"
});

//Personal
app.post("/personal", async (req, res) => { //agregar una persona
    const {nombre, apellido, dni, correo, puesto} = req.body;
    await pool.query(
        "INSERT INTO personal (nombre, apellido, dni, correo, puesto) VALUES ($1, $2, $3, $4, $5)",
        [nombre, apellido, dni, correo, puesto]
    );
    res.json({
        mensaje: "Persona agregada correctamente" //respuesta
    });
});

app.get("/personal", async (req, res)=>{ //sirve para obtener todas las personas
    //para que postgreSQL devuelva todas las personas
    let resultado = await pool.query(
        "SELECT * FROM personal" 
    );

    res.json(resultado.rows); //envia las personas al frontend
});


app.delete("/personal/:id", async (req, res) => { //la url tiene un parametro que es posicion
    let id = Number(req.params.id);

    await pool.query(
        "DELETE FROM personal WHERE id = $1",
        [id]
    );

    res.json({
        mensaje: "Persona eliminada correctamente"
    });
});

app.put("/personal/:posicion", async (req, res) => {
    let posicion = Number(req.params.posicion);

    const { nombre, apellido, dni, correo, puesto } = req.body;

    await pool.query(
        //busca la persona cuyo id sea igual a posicion y reemplaza sus datos por los nuevos
        "UPDATE personal SET nombre = $1, apellido = $2, dni = $3, correo = $4, puesto = $5 WHERE id = $6",
        [nombre, apellido, dni, correo, puesto, posicion]
    );

    res.json({
        mensaje: "Persona actualizada correctamente"
    });
    
});

//Alumnos
app.post("/alumnos", async (req, res) => { //agregar un alumno personal
    const {legajo, nombre, apellido, dni, correo, carrera, anio} = req.body;
    await pool.query(
        "INSERT INTO alumnos (legajo, nombre, apellido, dni, correo, carrera, anio) VALUES ($1, $2, $3, $4, $5, $6, $7)",
        [legajo, nombre, apellido, dni, correo, carrera, anio]
    );
    res.json({
        mensaje: "Alumno agregado correctamente" //respuesta
    });
});

app.get("/alumnos", async (req, res)=>{ //sirve para obtener todos los alumnos
    //para que postgreSQL devuelva todos los alumnos
    let resultado = await pool.query(
        "SELECT * FROM alumnos" 
    );

    res.json(resultado.rows); //envia los alumnos al frontend
});

app.delete("/alumnos/:id", async (req, res) => { //la url tiene un parametro que es posicion
    let id = Number(req.params.id);

    await pool.query(
        "DELETE FROM alumnos WHERE id = $1",
        [id]
    );

    res.json({
        mensaje: "Alumno eliminado correctamente"
    });
});


app.put("/alumnos/:posicion", async (req, res) => {
    let posicion = Number(req.params.posicion);

    const { legajo, nombre, apellido, dni, correo, carrera, anio } = req.body;

    await pool.query(
        //busca el alumno cuyo id sea igual a posicion y reemplaza sus datos por los nuevos
        "UPDATE alumnos SET legajo = $1, nombre = $2, apellido = $3, dni = $4, correo = $5, carrera = $6, anio = $7 WHERE id = $8",
        [legajo, nombre, apellido, dni, correo, carrera, anio, posicion]
    );

    res.json({
        mensaje: "Alumno actualizado correctamente"
    });
    
});

//Puerto
app.listen(3000,()=>{ //que empiece a escuchar en el puerto 3000
    console.log("servidor escuchando en http://localhost:3000")
})
let alumnos = [];
let posicionEditando = -1;
async function guardarAlumnos(){
    let dniDisponible = true;
    let legajoDisponible = true;

    event.preventDefault(); //evita que se recargue la pagina
    let legajo = document.getElementById("legajo").value;
    let nombreA = document.getElementById("nombreAlumno").value;
    let apellidoA = document.getElementById("apellidoAlumno").value;
    let dniA = document.getElementById("dniAlumno").value;
    let correoA = document.getElementById("correoAlumno").value;
    let carrera = document.getElementById("carreraAlumno").value;
    let anio = document.getElementById("anio").value;

    let mensaje = document.getElementById("mensaje");

    if ((legajo =="") || (nombreA=="") || (apellidoA=="") || (dniA=="") || (correoA=="") || (carrera=="") || (anio=="")){
        mensaje.innerText = "Debe completar todos los campos";
        mensaje.style.color = "red";
    } else{
        if(posicionEditando == -1){

            for(let i=0;i<alumnos.length;i++){
                if(legajo == alumnos[i].legajo){
                    alert("Ese legajo ya está registrado");
                    document.getElementById("legajo").value = "";
                    legajoDisponible = false;
                    break;
                }
                if (dniA == alumnos[i].dni){
                    alert("Ese dni ya está registrado");
                    document.getElementById("dniAlumno").value = "";
                    dniDisponible = false;
                    break;
                }
            }

            if (legajoDisponible==true && dniDisponible == true){
                mensaje.innerText = "Datos guardados correctamente";
                mensaje.style.color = "green";

                document.getElementById("legajo").value = "";
                document.getElementById("nombreAlumno").value = "";
                document.getElementById("apellidoAlumno").value = "";
                document.getElementById("dniAlumno").value = "";
                document.getElementById("correoAlumno").value = "";
                document.getElementById("carreraAlumno").value = "";
                document.getElementById("anio").value = "";

                let a = {
                    legajo: legajo,
                    nombre: nombreA,
                    apellido: apellidoA,
                    dni: dniA,
                    correo: correoA,
                    carrera: carrera,
                    anio: anio
                }
                let respuesta = await fetch("http://localhost:3000/alumnos", { //espera a que termine fetch antes de seguir
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(a) //convierte objeto javascript a json
                });

                let datos = await respuesta.json(); //json a objeto javascript que se guarda en datos
                console.log(datos);

                await cargarAlumnos();
            }
        } else{
            for(let i=0;i<alumnos.length;i++){

                if((legajo == alumnos[i].legajo) && (alumnos[i].id != posicionEditando)){
                    alert("Ese legajo ya esta registrado");
                    document.getElementById("legajo").value = "";
                    legajoDisponible = false;
                    break;
                }

                if((dniA == alumnos[i].dni) && (alumnos[i].id != posicionEditando)){
                    alert("Ese DNI ya esta registrado");
                    document.getElementById("dniAlumno").value = "";
                    dniDisponible = false;
                    break;
                }
            }

            if (legajoDisponible==true && dniDisponible == true){
                let a = {
                    legajo: legajo,
                    nombre: nombreA,
                    apellido: apellidoA,
                    dni: dniA,
                    correo: correoA,
                    carrera: carrera,
                    anio: anio
                }
                let respuesta = await fetch(`http://localhost:3000/alumnos/${posicionEditando}`, { //espera a que termine fetch antes de seguir
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(a) //convierte objeto javascript a json
                });
                let datos = await respuesta.json();
                mensaje.innerText = datos.mensaje;
                mensaje.style.color = "green";

                await cargarAlumnos();

                document.getElementById("legajo").value = "";
                document.getElementById("nombreAlumno").value = "";
                document.getElementById("apellidoAlumno").value = "";
                document.getElementById("dniAlumno").value = "";
                document.getElementById("correoAlumno").value = "";
                document.getElementById("carreraAlumno").value = "";
                document.getElementById("anio").value = "";

                posicionEditando = -1;

            }
            

        }
    }
}

async function cargarAlumnos(){
    let respuesta = await fetch("http://localhost:3000/alumnos", {
        method: "GET"
    });
    let datos = await respuesta.json();
    alumnos = datos; //el vector alumnos toma los datos de datos
    mostrarTabla();
}

function mostrarTabla(){
    let cuerpoTabla = document.getElementById("cuerpoTabla");
    cuerpoTabla.innerHTML = ""; //vacia la tabla para que no se repitan datos

    for (let i=0; i<alumnos.length;i++){
        cuerpoTabla.innerHTML += `
            <tr>
                <td>${alumnos[i].legajo}</td>
                <td>${alumnos[i].nombre}</td>
                <td>${alumnos[i].apellido}</td>
                <td>${alumnos[i].dni}</td>
                <td>${alumnos[i].correo}</td>
                <td>${alumnos[i].carrera}</td>
                <td>${alumnos[i].anio}</td>
                <td>
                    <div class="acciones">
                        <button class="btnEditar" onclick="editarAlumno(${alumnos[i].id})">Editar</button>
                        <button class="btnEliminar" onclick="eliminarAlumno(${alumnos[i].id})">Eliminar</button>
                    </div>
                </td>
            </tr>
        `;
        //con $ y llaves evalua lo que esta dentro y escribe su resultado
        //para el boton eliminar, obtiene la posicion del vector ya que cada alumno registrado tiene su propio boton. Con onclick se detecta cuando se haga clic en el boton Eliminar llamando a la funcion eliminarAlumno para eliminar el alumno
    }
}

function editarAlumno(id){
    let alumno = alumnos.find(a => a.id == id); //dentro del vector personal, busca la persona cuyo id sea igual al que se recibio

    posicionEditando = id;

    document.getElementById("legajo").value = alumno.legajo;
    document.getElementById("nombreAlumno").value = alumno.nombre;
    document.getElementById("apellidoAlumno").value = alumno.apellido;
    document.getElementById("dniAlumno").value = alumno.dni;
    document.getElementById("correoAlumno").value = alumno.correo;
    document.getElementById("carreraAlumno").value = alumno.carrera;
    document.getElementById("anio").value = alumno.anio;
}

//la funcion para editar devuelve los datos del alumno en la posicion requerida al formulario para poder editarlos

async function eliminarAlumno(id){
    console.log("ID que quiero eliminar:", id);
    let mensaje = document.getElementById("mensaje");

    if (confirm("¿Seguro que desea eliminar este alumno?")) {
        let respuesta = await fetch(`http://localhost:3000/alumnos/${id}`, {
            method: "DELETE"
        });

        let datos = await respuesta.json();

        mensaje.innerText = datos.mensaje;
        mensaje.style.color = "green";

        await cargarAlumnos();
    }
}

document.getElementById("btnGuardar").addEventListener("click", guardarAlumnos);
cargarAlumnos();
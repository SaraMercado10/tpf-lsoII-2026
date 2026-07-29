let personal = [];
let posicionEditando = -1;
async function guardarPersonal(){ //async para usar await
    let dniDisponible = true;
    event.preventDefault(); //evita que se recargue la pagina
    let nombreP = document.getElementById("nombrePersonal").value;
    let apellidoP = document.getElementById("apellidoPersonal").value;
    let dniP = document.getElementById("dniPersonal").value;
    let correoP = document.getElementById("correoPersonal").value;
    let puesto = document.getElementById("puestoPersonal").value;

    let mensaje = document.getElementById("mensaje");

    if ((nombreP=="") || (apellidoP=="") || (dniP=="") || (correoP=="") || (puesto=="")){
        mensaje.innerText = "Debe completar todos los campos";  //texto interno
        mensaje.style.color = "red";
    } else{
        

        if(posicionEditando == -1){

            for(let i=0;i<personal.length;i++){
                if (dniP == personal[i].dni){
                    alert("Ese dni ya esta registrado");
                    document.getElementById("dniPersonal").value = "";
                    dniDisponible = false;
                    break;
                }
            }

            if (dniDisponible == true){
                mensaje.innerText = "Datos guardados correctamente";
                mensaje.style.color = "green";

                document.getElementById("nombrePersonal").value = "";
                document.getElementById("apellidoPersonal").value = "";
                document.getElementById("dniPersonal").value = "";
                document.getElementById("correoPersonal").value = "";
                document.getElementById("puestoPersonal").value = "";

                let p = {
                    nombre: nombreP,
                    apellido: apellidoP,
                    dni: dniP,
                    correo: correoP,
                    puesto: puesto
                }

                let respuesta = await fetch(`http://localhost:3000/personal`, { //espera a que termine fetch antes de seguir
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(p) //convierte objeto javascript a json
                });

                let datos = await respuesta.json(); //json a objeto javascript que se guarda en datos
                console.log(datos);

                await cargarPersonal();
            }
        } else{
            for(let i=0; i<personal.length; i++){
                if((dniP == personal[i].dni) && (personal[i].id != posicionEditando)){
                    alert("Ese DNI ya esta registrado");
                    document.getElementById("dniPersonal").value = "";
                    dniDisponible = false;
                    break;
                }
            }

            if (dniDisponible == true){

                let p = {
                    nombre: nombreP,
                    apellido: apellidoP,
                    dni: dniP,
                    correo: correoP,
                    puesto: puesto
                }

                let respuesta = await fetch(`http://localhost:3000/personal/${posicionEditando}`, { //espera a que termine fetch antes de seguir
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(p) //convierte objeto javascript a json. Envia el objeto p al backend
                });
                let datos = await respuesta.json(); //json a objeto javascript que se guarda en datos
                mensaje.innerText = datos.mensaje;
                mensaje.style.color = "green";

                await cargarPersonal();

                document.getElementById("nombrePersonal").value = "";
                document.getElementById("apellidoPersonal").value = "";
                document.getElementById("dniPersonal").value = "";
                document.getElementById("correoPersonal").value = "";
                document.getElementById("puestoPersonal").value = "";

                posicionEditando = -1;

            }
            

        }
    }
}

async function cargarPersonal(){
    let respuesta = await fetch("http://localhost:3000/personal", {
        method: "GET"
    });
    let datos = await respuesta.json();
    personal = datos; //el vector personal toma los datos de datos
    mostrarTabla();
}

function mostrarTabla(){
    let cuerpoTabla = document.getElementById("cuerpoTabla");
    cuerpoTabla.innerHTML = ""; //vacia la tabla para que no se repitan datos

    for (let i=0; i<personal.length;i++){
        cuerpoTabla.innerHTML += `
            <tr>
                <td>${personal[i].nombre}</td>
                <td>${personal[i].apellido}</td>
                <td>${personal[i].dni}</td>
                <td>${personal[i].correo}</td>
                <td>${personal[i].puesto}</td>
                <td>
                    <div class="acciones">
                        <button class="btnEditar" onclick="editarPersonal(${personal[i].id})">Editar</button>
                        <button class="btnEliminar" onclick="eliminarPersonal(${personal[i].id})">Eliminar</button>
                    </div>
                </td>
            </tr>
        `;
        //con $ y llaves evalua lo que esta demtro y escribe su resultado
        //editar la persona cuyo id sea igual a uno dado
        //para el boton eliminar, obtiene la posicion del vector ya que cada persona registrada tiene su propio boton. Con onclick se detecta cuando se haga clic en el boton Eliminar llamando a la funcion eliminarPersonal para eliminar la persona
    }
}

function editarPersonal(id){
    let persona = personal.find(p => p.id == id); //dentro del vector personal, busca la persona cuyo id sea igual al que se recibio

    posicionEditando = id;

    document.getElementById("nombrePersonal").value = persona.nombre;
    document.getElementById("apellidoPersonal").value = persona.apellido;
    document.getElementById("dniPersonal").value = persona.dni;
    document.getElementById("correoPersonal").value = persona.correo;
    document.getElementById("puestoPersonal").value = persona.puesto;

    

}
//la funcion para editar devuelve los datos de la persona en la posicion requerida al formulario para poder editarlos

async function eliminarPersonal(id){
    console.log("ID que quiero eliminar:", id);
    let mensaje = document.getElementById("mensaje");

    if (confirm("¿Seguro que desea eliminar esta persona?")) {
        let respuesta = await fetch(`http://localhost:3000/personal/${id}`, {
            method: "DELETE"
        });

        let datos = await respuesta.json();

        mensaje.innerText = datos.mensaje;
        mensaje.style.color = "green";

        await cargarPersonal();
    }
}
document.getElementById("btnGuardar").addEventListener("click", guardarPersonal);
cargarPersonal();
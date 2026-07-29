function abrirPersonal(){
    window.location.href = "personal.html";
}

function abrirAlumnos(){
    window.location.href = "alumnos.html";
}

document.getElementById("btnPersonal").addEventListener("click", abrirPersonal);
document.getElementById("btnAlumnos").addEventListener("click", abrirAlumnos);
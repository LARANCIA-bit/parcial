function validarNombreAp() {
    const nombre = document.getElementById("nombre").value.trim();
    const soloLetras = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/;
    if (nombre === "" || !soloLetras.test(nombre)|| nombre.length < 3) {
        document.getElementById("resultado").innerHTML = "<span class='error'>Nombre inválido</span>";
        return false;
    }
    return true;
}

function validarDni() {
    const dni = document.getElementById("dni").value;
    if (dni === "" || isNaN(dni) || dni.length !== 8) {
        document.getElementById("resultado").innerHTML = "<span class='error'>DNI inválido</span>";
        return false;
    }
    return true;
}

function validarFechaDeNacimiento() {
    const fecha = document.getElementById("fechaDeNacimiento").value;
    if (fecha === "") {
        document.getElementById("resultado").innerHTML = "<span class='error'>Fecha inválida</span>";
        return false;
    }

    const [anio, mes, dia] = fecha.split("-").map(Number);
    const nacimiento = new Date(anio, mes - 1, dia);
    const hoy = new Date();
    let edad = hoy.getFullYear() - nacimiento.getFullYear();
    const diffMes = hoy.getMonth() - nacimiento.getMonth();
    if (diffMes < 0 || (diffMes === 0 && hoy.getDate() < nacimiento.getDate())) {
        edad -= 1;
    }

    if (edad < 18) {
        document.getElementById("resultado").innerHTML = "<span class='error'>Debes ser mayor de edad</span>";
        return false;
    }

    return true;
}

document.getElementById("formulario").addEventListener("submit", function(event) {
    event.preventDefault();
    const resultado = document.getElementById("resultado");

    if (validarNombreAp() && validarDni() && validarFechaDeNacimiento()) {
        document.getElementById("resultado").innerHTML = "<span class='exito'>Formulario válido</span>";
    }
});
function hacerPreguntas() {
    const resp1 = prompt("¿Cuál es tu nacionalidad?");
    const resp2 = prompt("¿Cuál es tu nivel de conocimiento en programación? (Básico / Intermedio / Avanzado)");
    const resp3 = prompt("¿Por qué elegiste esta carrera?");

    const respuestas = document.getElementById("respuestas");

    respuestas.innerHTML = `
        <p>Pregunta 1: ${resp1 !== null ? resp1 : "No respondió"}</p>
        <p>Pregunta 2: ${resp2 !== null ? resp2 : "No respondió"}</p>
        <p>Pregunta 3: ${resp3 !== null ? resp3 : "No respondió"}</p>
    `;
}



let pantalla = document.getElementById("pantalla");
let operacion = "";

// Mostrar nombre completo cuando se llenen los datos
document.getElementById("formDatos").addEventListener("submit", function(e) {
    e.preventDefault();

    let nombre = document.getElementById("nombre").value;
    let apellido = document.getElementById("apellido").value;
    let correo = document.getElementById("correo").value;

    if(nombre && apellido && correo) {
        document.getElementById("resultado").value = nombre + " " + apellido;
        document.getElementById("calculadora").style.display = "block"; // Muestra la calculadora
    } else {
        alert("Por favor, complete todos los campos.");
    }
});

// Funciones de calculadora
function agregarNumero(num) {
    pantalla.value += num;
}

function agregarOperacion(op) {
    pantalla.value += op;
}

function borrarPantalla() {
    pantalla.value = "";
}

function calcularResultado() {
    try {
        pantalla.value = eval(pantalla.value);
    } catch {
        pantalla.value = "Error";
    }
}

function usarFuncion(func) {
    let valor = parseFloat(pantalla.value);
    if(isNaN(valor)) {
        pantalla.value = "Error";
        return;
    }

    switch(func) {
        case "√":
            pantalla.value = Math.sqrt(valor);
            break;
        case "sin":
            pantalla.value = Math.sin(valor * Math.PI/180).toFixed(4);
            break;
        case "cos":
            pantalla.value = Math.cos(valor * Math.PI/180).toFixed(4);
            break;
        case "tan":
            pantalla.value = Math.tan(valor * Math.PI/180).toFixed(4);
            break;
    }
}
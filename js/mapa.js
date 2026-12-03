/* MATHKIDS - SELECCION DE PLANETAS */

var operacionSeleccionada = "suma";

function nombreOperacion(operacion) {
    if (operacion === "resta") return "Planeta Resta";
    if (operacion === "multiplicacion") return "Planeta Multiplicación";
    if (operacion === "division") return "Planeta División";
    return "Planeta Suma";
}

function inicializarMapa() {
    var mensaje = document.getElementById("mensaje-planeta");
    var botonElegir = document.getElementById("btn-elegir-planeta");

    operacionSeleccionada = MathKidsSelectorTarjetas.inicializar(
        ".tarjeta-planeta",
        "data-operacion",
        operacionSeleccionada,
        function (operacion) {
            operacionSeleccionada = operacion;
            mensaje.textContent = "Has seleccionado el " + nombreOperacion(operacion) + ".";
        }
    );

    botonElegir.addEventListener("click", function () {
        MathKidsRepositorio.guardar("mathkids_operacion", operacionSeleccionada);
        MathKidsNavegacion.irA("dificultad.html");
    });
}

function mostrarDatosExplorador() {
    var jugador = obtenerJugador();
    MathKidsInterfaz.actualizarIdentidadExplorador(
        jugador,
        "nombre-mapa",
        "avatar-mapa"
    );
}

document.addEventListener("DOMContentLoaded", function () {
    if (document.getElementById("pantalla-mapa")) {
        inicializarMapa();
        mostrarDatosExplorador();

        var inicio = document.getElementById("btn-mapa-inicio");
        if (inicio) {
            inicio.addEventListener("click", function () {
                MathKidsNavegacion.irA("index.html");
            });
        }
    }
});

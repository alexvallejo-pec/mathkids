/* MATHKIDS - SELECCION DE DIFICULTAD */

var nivelSeleccionado = "facil";

function nombreNivelDificultad(nivel) {
    return nombreNivel(nivel);
}

function mostrarDificultad() {
    var jugador = obtenerJugador();

    MathKidsInterfaz.actualizarIdentidadExplorador(
        jugador,
        "nombre-dificultad",
        "avatar-dificultad"
    );

    var operacion = MathKidsRepositorio.obtener("mathkids_operacion");
    var titulo = "Planeta Suma";
    var icono = "🪐";

    if (operacion === "resta") {
        titulo = "Planeta Resta";
        icono = "🌕";
    } else if (operacion === "multiplicacion") {
        titulo = "Planeta Multiplicación";
        icono = "🌎";
    } else if (operacion === "division") {
        titulo = "Planeta División";
    }

    document.getElementById("titulo-planeta-dificultad").textContent = titulo;
    document.getElementById("icono-planeta-dificultad").textContent = icono;
    document.getElementById("mensaje-dificultad").textContent = "Has elegido el nivel " + nombreNivelDificultad(nivelSeleccionado) + ".";
}

function inicializarDificultad() {
    var mensaje = document.getElementById("mensaje-dificultad");

    nivelSeleccionado = MathKidsSelectorTarjetas.inicializar(
        ".tarjeta-nivel",
        "data-nivel",
        nivelSeleccionado,
        function (nivel) {
            nivelSeleccionado = nivel;
            mensaje.textContent = "Has elegido el nivel " + nombreNivelDificultad(nivel) + ".";
        }
    );

    document.getElementById("btn-volver-mapa").addEventListener("click", function () {
        MathKidsNavegacion.irA("mapa.html");
    });

    document.getElementById("btn-iniciar-juego").addEventListener("click", function () {
        MathKidsRepositorio.guardar("mathkids_nivel", nivelSeleccionado);
        MathKidsNavegacion.irA("juego.html");
    });
}

document.addEventListener("DOMContentLoaded", function () {
    if (document.getElementById("pantalla-dificultad")) {
        inicializarDificultad();
        mostrarDificultad();

        var inicio = document.getElementById("btn-dificultad-inicio");
        if (inicio) {
            inicio.addEventListener("click", function () {
                MathKidsNavegacion.irA("index.html");
            });
        }
    }
});

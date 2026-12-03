/* MATHKIDS - NAVEGACION Y REGISTRO */

document.addEventListener("DOMContentLoaded", function () {
    var comenzar = document.getElementById("btn-comenzar");
    var regresar = document.getElementById("btn-regresar");
    var continuar = document.getElementById("btn-continuar");
    var nombre = document.getElementById("nombre-jugador");
    var mensaje = document.getElementById("mensaje-registro");

    if (comenzar) {
        comenzar.addEventListener("click", function () {
            MathKidsNavegacion.irA("registro.html");
        });
    }

    if (regresar) {
        regresar.addEventListener("click", function () {
            MathKidsNavegacion.irA("index.html");
        });
    }

    // Comprueba el nombre y guarda el registro.
    function continuarRegistro() {
        var valor = nombre.value.trim();

        if (valor.length < 2) {
            mensaje.textContent = "Escribe un nombre de al menos 2 caracteres.";
            nombre.focus();
        } else {
            guardarJugador(valor);
            MathKidsNavegacion.irA("mapa.html");
        }
    }

    if (continuar && nombre) {
        continuar.addEventListener("click", continuarRegistro);

        nombre.addEventListener("keydown", function (evento) {
            if (evento.key === "Enter") {
                continuarRegistro();
            }
        });

        // Si ya existe un jugador, muestra sus datos.
        var guardado = obtenerJugador();

        if (guardado) {
            nombre.value = guardado.nombre;

            var tarjeta = document.querySelector('[data-personaje="' + guardado.personaje + '"]');

            if (tarjeta) {
                seleccionarPersonaje(guardado.personaje, tarjeta);
            }
        }

        inicializarSeleccionPersonajes();
    }
});

/* MATHKIDS - JUEGO MATEMATICO */

var TOTAL_PREGUNTAS = 10;

var preguntasPartida = [];
var indicePregunta = 0;
var puntosPartida = 0;
var respuestasCorrectas = 0;
var preguntasRespondidas = 0;
var respuestasRegistradas = [];
var tiempoRestante = tiempoNivel("facil");
var temporizadorPartida = null;
var partidaActiva = false;
var idPartidaActual = null;

function simboloOperacion(operacion) {
    if (operacion === "resta") return "−";
    if (operacion === "multiplicacion") return "×";
    if (operacion === "division") return "÷";
    return "+";
}

function tituloOperacion(operacion) {
    if (operacion === "resta") return "Planeta Resta";
    if (operacion === "multiplicacion") return "Planeta Multiplicación";
    if (operacion === "division") return "Planeta División";
    return "Planeta Suma";
}

function tituloNivel(nivel) {
    return nombreNivel(nivel);
}

function tiempoDelNivel(nivel) {
    return tiempoNivel(nivel);
}

// Genera un numero entero aleatorio entre los dos valores.
function numeroAleatorio(minimo, maximo) {
    return Math.floor(Math.random() * (maximo - minimo + 1)) + minimo;
}

// ESTRATEGIAS DE GENERACION DE PREGUNTAS
// Cada funcion sabe crear preguntas de una operacion matematica.
// Este es el patron Strategy: varias formas de hacer una tarea comun.

function generarPreguntaSuma(nivel) {
    var maximo = maximoOperacion(nivel, "suma");

    var numero1 = numeroAleatorio(1, maximo);
    var numero2 = numeroAleatorio(1, maximo);

    return crearPregunta(numero1, numero2, "suma", numero1 + numero2);
}

function generarPreguntaResta(nivel) {
    var maximo = maximoOperacion(nivel, "resta");

    var numero1 = numeroAleatorio(1, maximo);
    var numero2 = numeroAleatorio(1, numero1);

    return crearPregunta(numero1, numero2, "resta", numero1 - numero2);
}

function generarPreguntaMultiplicacion(nivel) {
    var maximo = maximoOperacion(nivel, "multiplicacion");

    var numero1 = numeroAleatorio(1, maximo);
    var numero2 = numeroAleatorio(1, 10);

    return crearPregunta(numero1, numero2, "multiplicacion", numero1 * numero2);
}

function generarPreguntaDivision(nivel) {
    var maximo = maximoOperacion(nivel, "division");

    // Se crea una division exacta para que el resultado sea entero.
    var numero2 = numeroAleatorio(1, maximo);
    var respuesta = numeroAleatorio(1, maximo);
    var numero1 = numero2 * respuesta;

    return crearPregunta(numero1, numero2, "division", respuesta);
}

// Guarda la estructura comun que usan todas las estrategias.
function crearPregunta(numero1, numero2, operacion, respuesta) {
    return {
        numero1: numero1,
        numero2: numero2,
        operacion: operacion,
        respuesta: respuesta,
        texto: numero1 + " " + simboloOperacion(operacion) + " " + numero2 + " = ?"
    };
}

// Tabla que relaciona cada operacion con su estrategia.
var estrategiasOperacion = {
    suma: generarPreguntaSuma,
    resta: generarPreguntaResta,
    multiplicacion: generarPreguntaMultiplicacion,
    division: generarPreguntaDivision
};

// Selecciona y ejecuta la estrategia correspondiente.
function generarPregunta(operacion, nivel) {
    var estrategia = estrategiasOperacion[operacion];

    // Si llega una operacion no reconocida, se conserva el comportamiento anterior:
    // se genera una pregunta de division.
    if (estrategia === undefined) {
        estrategia = estrategiasOperacion.division;
    }

    return estrategia(nivel);
}

// Prepara diez preguntas y evita repetir la misma operacion.
function crearPartida(operacion, nivel) {
    var preguntas = [];
    var combinaciones = [];
    var intentos = 0;

    while (preguntas.length < TOTAL_PREGUNTAS && intentos < 1000) {
        var pregunta = generarPregunta(operacion, nivel);
        var clave = pregunta.numero1 + "-" + pregunta.operacion + "-" + pregunta.numero2;

        // Busca la pregunta en la lista con un ciclo sencillo.
        var repetida = false;
        for (var i = 0; i < combinaciones.length; i++) {
            if (combinaciones[i] === clave) {
                repetida = true;
                break;
            }
        }

        if (repetida === false) {
            combinaciones.push(clave);
            preguntas.push(pregunta);
        }

        intentos++;
    }

    return preguntas;
}

function iniciarJuego() {
    var operacion = MathKidsRepositorio.obtener("mathkids_operacion") || "suma";
    var nivel = MathKidsRepositorio.obtener("mathkids_nivel") || "facil";
    var jugador = obtenerJugador();

    preguntasPartida = crearPartida(operacion, nivel);
    idPartidaActual = generarIdPartida();
    indicePregunta = 0;
    puntosPartida = 0;
    respuestasCorrectas = 0;
    preguntasRespondidas = 0;
    respuestasRegistradas = [];
    tiempoRestante = tiempoDelNivel(nivel);
    partidaActiva = true;

    document.getElementById("operacion-juego").textContent = tituloOperacion(operacion);
    document.getElementById("nivel-juego").textContent = "Nivel " + tituloNivel(nivel);

    if (jugador) {
        document.getElementById("jugador-juego").textContent = jugador.nombre + " · " + avatarDe(jugador.personaje);
    } else {
        document.getElementById("jugador-juego").textContent = "Explorador · 👨‍🚀";
    }

    document.getElementById("btn-comprobar").disabled = false;
    document.getElementById("respuesta-jugador").disabled = false;
    document.getElementById("tiempo-restante").textContent = tiempoRestante;

    mostrarPregunta();

    clearInterval(temporizadorPartida);
    temporizadorPartida = setInterval(actualizarTemporizador, 1000);
}

function mostrarPregunta() {
    var pregunta = preguntasPartida[indicePregunta];
    var respuesta = document.getElementById("respuesta-jugador");

    document.getElementById("operacion-matematica").textContent = pregunta.texto;
    document.getElementById("contador-pregunta").textContent = "Pregunta " + (indicePregunta + 1) + " de " + TOTAL_PREGUNTAS;
    document.getElementById("puntuacion-juego").textContent = "Puntos: " + puntosPartida;
    document.getElementById("progreso-juego").style.width = (indicePregunta / TOTAL_PREGUNTAS * 100) + "%";

    respuesta.value = "";
    respuesta.focus();

    var retroalimentacion = document.getElementById("retroalimentacion");
    retroalimentacion.textContent = "¡Tú puedes, explorador!";
    retroalimentacion.className = "retroalimentacion";
}

function comprobarRespuesta() {
    if (partidaActiva === false) return;

    var campo = document.getElementById("respuesta-jugador");
    var retroalimentacion = document.getElementById("retroalimentacion");

    if (campo.value.trim() === "") {
        retroalimentacion.textContent = "Escribe una respuesta antes de continuar.";
        return;
    }

    var respuestaUsuario = Number(campo.value);
    var respuestaCorrecta = preguntasPartida[indicePregunta].respuesta;

    preguntasRespondidas++;
    respuestasRegistradas[indicePregunta] = respuestaUsuario;

    if (respuestaUsuario === respuestaCorrecta) {
        puntosPartida = puntosPartida + 10;
        respuestasCorrectas++;
        retroalimentacion.textContent = "¡Muy bien! Respuesta correcta. +10 puntos";
        retroalimentacion.className = "retroalimentacion correcta";
    } else {
        retroalimentacion.textContent = "¡Buen intento! La respuesta era " + respuestaCorrecta + ".";
        retroalimentacion.className = "retroalimentacion incorrecta";
    }

    document.getElementById("puntuacion-juego").textContent = "Puntos: " + puntosPartida;
    document.getElementById("btn-comprobar").disabled = true;

    setTimeout(function () {
        if (partidaActiva === false) return;

        indicePregunta++;

        if (indicePregunta >= TOTAL_PREGUNTAS) {
            finalizarPartida("completada");
        } else {
            document.getElementById("btn-comprobar").disabled = false;
            mostrarPregunta();
        }
    }, 900);
}

function actualizarTemporizador() {
    tiempoRestante--;
    document.getElementById("tiempo-restante").textContent = tiempoRestante;

    if (tiempoRestante <= 0) {
        finalizarPartida("tiempo");
    }
}

function finalizarPartida(motivo) {
    if (partidaActiva === false) return;

    partidaActiva = false;
    clearInterval(temporizadorPartida);

    document.getElementById("btn-comprobar").disabled = true;
    document.getElementById("respuesta-jugador").disabled = true;

    var nivel = MathKidsRepositorio.obtener("mathkids_nivel") || "facil";
    var datosPreguntas = [];

    for (var i = 0; i < preguntasPartida.length; i++) {
        var respondida = i < preguntasRespondidas;
        var respuestaUsuario = null;
        var correcta = false;

        if (respondida) {
            respuestaUsuario = respuestasRegistradas[i];
            correcta = preguntasPartida[i].respuesta === respuestaUsuario;
        }

        datosPreguntas.push({
            texto: preguntasPartida[i].texto,
            respuesta: preguntasPartida[i].respuesta,
            respondida: respondida,
            correcta: correcta,
            respuestaUsuario: respuestaUsuario
        });
    }

    var jugador = obtenerJugador();
    var operacion = MathKidsRepositorio.obtener("mathkids_operacion") || "suma";

    var datosResultado = {
        id_partida: idPartidaActual || generarIdPartida(),
        id_jugador: jugador && jugador.id_jugador ? jugador.id_jugador : "MK-ANONIMO",
        id_planeta: idPlanetaPorOperacion(operacion),
        motivo: motivo,
        puntos: puntosPartida,
        correctas: respuestasCorrectas,
        totalRespondidas: preguntasRespondidas,
        tiempo: tiempoDelNivel(nivel) - tiempoRestante,
        preguntas: datosPreguntas
    };

    MathKidsRepositorio.guardar("mathkids_resultado_actual", JSON.stringify(datosResultado));
    MathKidsNavegacion.irA("resultados.html");
}

function salirAlMapa() {
    partidaActiva = false;
    clearInterval(temporizadorPartida);
    MathKidsNavegacion.irA("mapa.html");
}

function inicializarJuego() {
    var comprobar = document.getElementById("btn-comprobar");
    var respuesta = document.getElementById("respuesta-jugador");
    var salir = document.getElementById("btn-salir-juego");

    if (!comprobar) return;

    comprobar.addEventListener("click", comprobarRespuesta);

    respuesta.addEventListener("keydown", function (evento) {
        if (evento.key === "Enter") {
            comprobarRespuesta();
        }
    });

    if (salir) {
        salir.addEventListener("click", salirAlMapa);
    }
}

document.addEventListener("DOMContentLoaded", function () {
    if (document.getElementById("pantalla-juego")) {
        inicializarJuego();
        iniciarJuego();
    }
});

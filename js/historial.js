/* MATHKIDS - HISTORIAL DE PARTIDAS */

function nombreOperacionHistorial(operacion) {
    if (operacion === "resta") return "Planeta Resta";
    if (operacion === "multiplicacion") return "Planeta Multiplicación";
    if (operacion === "division") return "Planeta División";
    return "Planeta Suma";
}

function iconoOperacionHistorial(operacion) {
    if (operacion === "resta") return "➖";
    if (operacion === "multiplicacion") return "✖️";
    if (operacion === "division") return "➗";
    return "➕";
}

function nombreNivelHistorial(nivel) {
    return nombreNivel(nivel);
}

function claveHistorialJugador() {
    var jugador = obtenerJugador();

    if (jugador && jugador.id_jugador) {
        return "mathkids_historial_id_" + encodeURIComponent(jugador.id_jugador);
    }

    var nombre = jugador && jugador.nombre ? jugador.nombre.trim().toLowerCase() : "explorador";
    return "mathkids_historial_" + encodeURIComponent(nombre);
}

function obtenerHistorial() {
    var historial;
    var claveNueva = claveHistorialJugador();

    try {
        historial = JSON.parse(MathKidsRepositorio.obtener(claveNueva) || "null");
        if (!Array.isArray(historial)) {
            // Conserva el historial de versiones anteriores, que se guardaba por nombre.
            var jugador = obtenerJugador();
            var nombreAntiguo = jugador && jugador.nombre ? jugador.nombre.trim().toLowerCase() : "explorador";
            var claveAntigua = "mathkids_historial_" + encodeURIComponent(nombreAntiguo);
            historial = JSON.parse(MathKidsRepositorio.obtener(claveAntigua) || "[]");
            if (!Array.isArray(historial)) historial = [];

            for (var m = 0; m < historial.length; m++) {
                if (!historial[m].id_partida) {
                    historial[m].id_partida = "PART-LEGACY-" + historial[m].id;
                }
                if (jugador && jugador.id_jugador && !historial[m].id_jugador) {
                    historial[m].id_jugador = jugador.id_jugador;
                }
                if (!historial[m].id_planeta) {
                    historial[m].id_planeta = idPlanetaPorOperacion(historial[m].operacion);
                }
            }

            if (historial.length > 0 && jugador && jugador.id_jugador) {
                MathKidsRepositorio.guardar(claveNueva, JSON.stringify(historial));
            }
        }
    } catch (error) {
        historial = [];
    }

    return historial;
}

function guardarPartidaHistorial(partida) {
    var historial = obtenerHistorial();
    var porcentaje = 0;

    if (partida.respondidas > 0) {
        porcentaje = Math.round(partida.correctas / partida.respondidas * 100);
    }

    var idPartida = partida.id_partida || generarIdPartida();

    // Si el ID ya existe, no vuelve a registrar la misma partida.
    for (var j = 0; j < historial.length; j++) {
        if (historial[j].id_partida === idPartida) {
            return;
        }
    }

    var nuevaPartida = {
        id: idPartida,
        id_partida: idPartida,
        id_jugador: partida.id_jugador || (obtenerJugador() ? obtenerJugador().id_jugador : "MK-ANONIMO"),
        id_planeta: partida.id_planeta || idPlanetaPorOperacion(partida.operacion),
        fecha: partida.fecha || new Date().toISOString(),
        operacion: partida.operacion,
        nivel: partida.nivel,
        puntos: partida.puntos,
        correctas: partida.correctas,
        respondidas: partida.respondidas,
        porcentaje: porcentaje,
        estrellas: partida.estrellas,
        tiempo: partida.tiempo,
        motivo: partida.motivo
    };

    historial.unshift(nuevaPartida);

    // Guarda solamente las 100 partidas mas recientes.
    var historialGuardado = [];
    for (var i = 0; i < historial.length && i < 100; i++) {
        historialGuardado.push(historial[i]);
    }

    MathKidsRepositorio.guardar(claveHistorialJugador(), JSON.stringify(historialGuardado));
}

function formatearFechaHistorial(fechaISO) {
    var fecha = new Date(fechaISO);

    if (isNaN(fecha.getTime())) {
        return "Fecha no disponible";
    }

    return fecha.toLocaleDateString("es-CO") + " " + fecha.toLocaleTimeString("es-CO", {
        hour: "2-digit",
        minute: "2-digit"
    });
}

function crearDatoHistorial(etiqueta, valor) {
    var contenedor = document.createElement("div");
    contenedor.className = "partida-historial-dato";

    var titulo = document.createElement("span");
    titulo.textContent = etiqueta;

    var texto = document.createElement("strong");
    texto.textContent = valor;

    contenedor.appendChild(titulo);
    contenedor.appendChild(texto);

    return contenedor;
}

function mostrarHistorial() {
    var jugador = obtenerJugador();
    var historial = obtenerHistorial();
    var lista = document.getElementById("lista-historial");
    var vacio = document.getElementById("historial-vacio");

    MathKidsInterfaz.actualizarIdentidadExplorador(
        jugador,
        "nombre-historial",
        "avatar-historial",
        "Explorador",
        "👨‍🚀"
    );

    document.getElementById("total-partidas-historial").textContent = historial.length;
    lista.innerHTML = "";

    if (historial.length === 0) {
        vacio.hidden = false;
    } else {
        vacio.hidden = true;
    }

    for (var i = 0; i < historial.length; i++) {
        var partida = historial[i];
        var tarjeta = document.createElement("article");
        tarjeta.className = "partida-historial";

        var principal = document.createElement("div");
        principal.className = "partida-historial-principal";

        var icono = document.createElement("span");
        icono.className = "partida-historial-icono";
        icono.textContent = iconoOperacionHistorial(partida.operacion);

        var titulo = document.createElement("div");
        var nombreOperacion = document.createElement("strong");
        nombreOperacion.textContent = nombreOperacionHistorial(partida.operacion);

        var fecha = document.createElement("small");
        fecha.textContent = formatearFechaHistorial(partida.fecha);

        titulo.appendChild(nombreOperacion);
        titulo.appendChild(fecha);
        principal.appendChild(icono);
        principal.appendChild(titulo);

        var nivel = crearDatoHistorial("Dificultad", nombreNivelHistorial(partida.nivel));
        var detalleAciertos = partida.correctas + "/" + partida.respondidas + " · " + partida.porcentaje + "% · " + (partida.tiempo || 0) + " s";
        var precision = crearDatoHistorial("Aciertos", detalleAciertos);

        var puntos = document.createElement("div");
        puntos.className = "partida-historial-puntos";
        puntos.textContent = partida.puntos + " pts";

        var detallePuntos = document.createElement("small");
        if (partida.estrellas === 1) {
            detallePuntos.textContent = "1 estrella";
        } else {
            detallePuntos.textContent = partida.estrellas + " estrellas";
        }

        puntos.appendChild(detallePuntos);
        tarjeta.appendChild(principal);
        tarjeta.appendChild(nivel);
        tarjeta.appendChild(precision);
        tarjeta.appendChild(puntos);
        lista.appendChild(tarjeta);
    }
}

function inicializarHistorial() {
    var inicio = document.getElementById("btn-historial-inicio");
    var jugar = document.getElementById("btn-historial-jugar");
    var comenzar = document.getElementById("btn-historial-comenzar");

    if (inicio) {
        inicio.addEventListener("click", function () {
            MathKidsNavegacion.irA("index.html");
        });
    }

    if (jugar) {
        jugar.addEventListener("click", function () {
            MathKidsNavegacion.irA("registro.html");
        });
    }

    if (comenzar) {
        comenzar.addEventListener("click", function () {
            MathKidsNavegacion.irA("registro.html");
        });
    }
}

document.addEventListener("DOMContentLoaded", function () {
    if (document.getElementById("pantalla-historial")) {
        inicializarHistorial();
        mostrarHistorial();
    }
});

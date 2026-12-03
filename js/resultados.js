/* MATHKIDS - RESULTADOS Y RANKING */

function nombreOperacionResultados(operacion) {
    if (operacion === "resta") return "Planeta Resta";
    if (operacion === "multiplicacion") return "Planeta Multiplicación";
    if (operacion === "division") return "Planeta División";
    return "Planeta Suma";
}

function nombreNivelResultados(nivel) {
    return nombreNivel(nivel);
}

// Calcula el porcentaje de respuestas correctas.
function calcularPorcentajeResultados(datos) {
    if (datos.totalRespondidas > 0) {
        return Math.round(datos.correctas / datos.totalRespondidas * 100);
    }

    return 0;
}

// Devuelve el mensaje que corresponde al desempeño de la partida.
function mensajeReconocimientoResultados(datos) {
    if (datos.correctas === 10) {
        return "Misión superada — ¡Muy bien! Has superado este reto. ¡Avanza al siguiente nivel!";
    }

    if (datos.correctas >= 5) {
        return "¡Súper! ¡Has evolucionado!";
    }

    if (datos.correctas >= 1) {
        return "¡Tu estrella es por tu esfuerzo! ¡Sigue aprendiendo!";
    }

    return "¡Gracias por intentarlo, explorador! Tu estrella reconoce tu esfuerzo. ¡Sigue practicando!";
}

// Prepara los datos comunes de jugador, operacion y nivel.
function obtenerContextoResultados(datos) {
    var jugador = obtenerJugador();
    var nombreJugador = jugador ? jugador.nombre : "Explorador";
    var avatarJugador = jugador ? avatarDe(jugador.personaje) : "👨‍🚀";
    var operacion = MathKidsRepositorio.obtener("mathkids_operacion") || "suma";
    var nivel = MathKidsRepositorio.obtener("mathkids_nivel") || "facil";
    var idJugador = datos.id_jugador || (jugador && jugador.id_jugador ? jugador.id_jugador : "MK-ANONIMO");

    return {
        jugador: jugador,
        nombreJugador: nombreJugador,
        avatarJugador: avatarJugador,
        operacion: operacion,
        nivel: nivel,
        idJugador: idJugador,
        idPlaneta: datos.id_planeta || idPlanetaPorOperacion(operacion),
        idPartida: datos.id_partida || generarIdPartida(),
        fecha: datos.fecha || new Date().toISOString()
    };
}

// Guarda el récord personal de esta operación y nivel.
function actualizarRecordResultados(datos, contexto) {
    var claveRecord = "mathkids_record_" + contexto.idJugador + "_" + contexto.operacion + "_" + contexto.nivel;
    var claveRecordAntigua = "mathkids_record_" + contexto.nombreJugador.toLowerCase() + "_" + contexto.operacion + "_" + contexto.nivel;
    var recordGuardado = MathKidsRepositorio.obtener(claveRecord);
    var recordAnterior = Number(recordGuardado !== null ? recordGuardado : (MathKidsRepositorio.obtener(claveRecordAntigua) || 0));
    var nuevoRecord = recordAnterior;

    if (datos.puntos > recordAnterior) {
        nuevoRecord = datos.puntos;
    }

    MathKidsRepositorio.guardar(claveRecord, nuevoRecord);
    document.getElementById("record-resultados").textContent = nuevoRecord + " puntos";
}

// Construye el objeto que se usa en el ranking.
function crearPartidaRanking(datos, contexto) {
    return {
        id_partida: contexto.idPartida,
        id_jugador: contexto.idJugador,
        id_planeta: contexto.idPlaneta,
        nombre: contexto.nombreJugador,
        operacion: contexto.operacion,
        nivel: contexto.nivel,
        puntos: datos.puntos,
        correctas: datos.correctas,
        tiempo: datos.tiempo,
        fecha: contexto.fecha
    };
}

// Construye el registro que se guarda en el historial del jugador.
function crearRegistroHistorial(datos, contexto) {
    return {
        id_partida: contexto.idPartida,
        id_jugador: contexto.idJugador,
        id_planeta: contexto.idPlaneta,
        operacion: contexto.operacion,
        nivel: contexto.nivel,
        puntos: datos.puntos,
        correctas: datos.correctas,
        respondidas: datos.totalRespondidas,
        estrellas: 1,
        tiempo: datos.tiempo,
        motivo: datos.motivo,
        fecha: contexto.fecha
    };
}

// Actualiza la interfaz con los datos de la partida.
function mostrarResultados(datos) {
    var contexto = obtenerContextoResultados(datos);
    var porcentaje = calcularPorcentajeResultados(datos);

    MathKidsInterfaz.actualizarIdentidadExplorador(
        contexto.jugador,
        "nombre-resultados",
        "avatar-resultados",
        contexto.nombreJugador,
        contexto.avatarJugador
    );

    if (datos.motivo === "tiempo") {
        document.getElementById("titulo-resultados").textContent = "¡Se terminó el tiempo!";
        document.getElementById("subtitulo-resultados").textContent = "¡Buen esfuerzo! Sigue practicando para superar tu marca.";
    } else {
        document.getElementById("titulo-resultados").textContent = "¡Misión completada!";
        document.getElementById("subtitulo-resultados").textContent = "¡Excelente trabajo! Has completado todos los desafíos.";
    }

    document.getElementById("puntos-resultados").textContent = datos.puntos;
    document.getElementById("correctas-resultados").textContent = datos.correctas + "/10";
    document.getElementById("porcentaje-resultados").textContent = porcentaje + "%";
    document.getElementById("estrellas-resultados").textContent = "⭐";
    document.getElementById("reconocimiento-resultados").textContent = mensajeReconocimientoResultados(datos);

    document.getElementById("operacion-resultados").textContent = nombreOperacionResultados(contexto.operacion);
    document.getElementById("nivel-resultados").textContent = "Nivel " + nombreNivelResultados(contexto.nivel);

    actualizarRecordResultados(datos, contexto);
    mostrarRevision(datos.preguntas);

    guardarEnRanking(crearPartidaRanking(datos, contexto));
    mostrarRanking();
    guardarPartidaHistorial(crearRegistroHistorial(datos, contexto));
}

// Muestra la respuesta del jugador y la respuesta correcta.
function mostrarRevision(preguntas) {
    var revision = document.getElementById("revision-respuestas");
    revision.innerHTML = "";

    if (!preguntas) return;

    for (var i = 0; i < preguntas.length; i++) {
        var pregunta = preguntas[i];
        var estado;
        var respuestaDada;
        var detalleCorrecta = "";

        if (pregunta.respondida === false) {
            estado = "Sin responder";
            respuestaDada = "Sin respuesta";
        } else if (pregunta.correcta) {
            estado = "Correcta";
            respuestaDada = pregunta.respuestaUsuario;
        } else {
            estado = "Incorrecta";
            respuestaDada = pregunta.respuestaUsuario;
            detalleCorrecta = " · Respuesta correcta: " + pregunta.respuesta;
        }

        var fila = document.createElement("p");
        fila.className = "revision-respuesta";
        fila.textContent = (i + 1) + ". " + pregunta.texto + " Tu respuesta: " + respuestaDada + " · " + estado + detalleCorrecta;
        revision.appendChild(fila);
    }
}

// Decide si la partida de la izquierda debe quedar despues de la derecha.
// Primero compara puntos, despues aciertos y finalmente el tiempo.
function debeCambiarOrden(partidaA, partidaB) {
    if (partidaA.puntos < partidaB.puntos) {
        return true;
    }

    if (partidaA.puntos === partidaB.puntos && partidaA.correctas < partidaB.correctas) {
        return true;
    }

    if (partidaA.puntos === partidaB.puntos &&
        partidaA.correctas === partidaB.correctas &&
        partidaA.tiempo > partidaB.tiempo) {
        return true;
    }

    return false;
}

// Guarda la partida y conserva los 50 mejores resultados.
function guardarEnRanking(partida) {
    var clave = "mathkids_ranking";
    var ranking = [];

    try {
        ranking = JSON.parse(MathKidsRepositorio.obtener(clave) || "[]");
        if (!Array.isArray(ranking)) ranking = [];
    } catch (error) {
        ranking = [];
    }

    var partidaRegistrada = false;
    for (var r = 0; r < ranking.length; r++) {
        if (ranking[r].id_partida && ranking[r].id_partida === partida.id_partida) {
            partidaRegistrada = true;
            break;
        }
    }

    if (!partidaRegistrada) {
        ranking.push(partida);
    }

    // Ordena por puntos, aciertos y tiempo usando comparaciones.
    for (var i = 0; i < ranking.length - 1; i++) {
        for (var j = 0; j < ranking.length - 1 - i; j++) {
            if (debeCambiarOrden(ranking[j], ranking[j + 1])) {
                var auxiliar = ranking[j];
                ranking[j] = ranking[j + 1];
                ranking[j + 1] = auxiliar;
            }
        }
    }

    var mejores = [];
    for (var k = 0; k < ranking.length && k < 50; k++) {
        mejores.push(ranking[k]);
    }

    MathKidsRepositorio.guardar(clave, JSON.stringify(mejores));
}

function mostrarRanking() {
    var contenedor = document.getElementById("lista-ranking");
    if (!contenedor) return;

    var ranking = [];

    try {
        ranking = JSON.parse(MathKidsRepositorio.obtener("mathkids_ranking") || "[]");
        if (!Array.isArray(ranking)) ranking = [];
    } catch (error) {
        ranking = [];
    }

    contenedor.innerHTML = "";

    for (var i = 0; i < ranking.length && i < 5; i++) {
        var fila = document.createElement("p");
        fila.className = "fila-ranking";
        fila.textContent = (i + 1) + ". " + ranking[i].nombre + " — " + ranking[i].puntos + " pts · " + ranking[i].correctas + "/10";
        contenedor.appendChild(fila);
    }

    if (ranking.length === 0) {
        contenedor.textContent = "Aún no hay resultados en el ranking.";
    }
}

function inicializarResultados() {
    var repetir = document.getElementById("btn-repetir-partida");
    var volverMapa = document.getElementById("btn-regresar-mapa-resultados");
    var volverInicio = document.getElementById("btn-inicio-resultados");

    if (repetir) {
        repetir.addEventListener("click", function () {
            MathKidsNavegacion.irA("juego.html");
        });
    }

    volverMapa.addEventListener("click", function () {
        MathKidsNavegacion.irA("mapa.html");
    });

    volverInicio.addEventListener("click", function () {
        MathKidsNavegacion.irA("index.html");
    });
}

document.addEventListener("DOMContentLoaded", function () {
    if (document.getElementById("pantalla-resultados")) {
        inicializarResultados();

        var datos = JSON.parse(MathKidsRepositorio.obtener("mathkids_resultado_actual") || "null");

        if (datos) {
            mostrarResultados(datos);
        } else {
            MathKidsNavegacion.irA("mapa.html");
        }
    }
});

/* MATHKIDS - GESTION DE JUGADORES */

var personajeSeleccionado = "astronauta";

// Normaliza nombres para comparar sin distinguir mayusculas ni espacios externos.
function normalizarNombreJugador(nombre) {
    return nombre.trim().toLowerCase();
}

// Recupera la lista de perfiles guardados. Si el dato esta dañado, inicia una lista vacia.
function obtenerListaJugadores() {
    try {
        var jugadores = MathKidsRepositorio.obtenerJSON("mathkids_jugadores", []);
        return Array.isArray(jugadores) ? jugadores : [];
    } catch (error) {
        return [];
    }
}

// Busca un perfil por nombre normalizado dentro de una lista.
function buscarJugadorPorNombre(nombre, jugadores) {
    var nombreNormalizado = normalizarNombreJugador(nombre);

    for (var i = 0; i < jugadores.length; i++) {
        if (jugadores[i] && jugadores[i].nombre &&
            normalizarNombreJugador(jugadores[i].nombre) === nombreNormalizado) {
            return jugadores[i];
        }
    }

    return null;
}

// Inserta un jugador o reemplaza su perfil si ya existe el mismo ID.
function actualizarJugadorEnLista(jugador, jugadores) {
    for (var i = 0; i < jugadores.length; i++) {
        if (jugadores[i] && jugadores[i].id_jugador === jugador.id_jugador) {
            jugadores[i] = jugador;
            return jugadores;
        }
    }

    jugadores.push(jugador);
    return jugadores;
}

// Persiste la lista de perfiles y el perfil actualmente activo.
function persistirJugadorActivo(jugador, jugadores) {
    MathKidsRepositorio.guardarJSON("mathkids_jugadores", jugadores);
    MathKidsRepositorio.guardarJSON("mathkids_jugador", jugador);
}

// Selecciona el personaje que eligio el jugador.
function seleccionarPersonaje(personaje, tarjetaSeleccionada) {
    personajeSeleccionado = personaje;

    var tarjetas = document.querySelectorAll(".tarjeta-personaje");

    for (var i = 0; i < tarjetas.length; i++) {
        var seleccionada = tarjetas[i] === tarjetaSeleccionada;

        if (seleccionada) {
            tarjetas[i].classList.add("seleccionado");
        } else {
            tarjetas[i].classList.remove("seleccionado");
        }

        tarjetas[i].setAttribute("aria-pressed", seleccionada);
    }
}

// Genera un identificador unico para cada jugador.
function generarIdJugador() {
    return "MK-" + new Date().getTime() + "-" + Math.floor(Math.random() * 1000);
}

// Genera un identificador unico para cada partida.
function generarIdPartida() {
    return "PART-" + new Date().getTime() + "-" + Math.floor(Math.random() * 1000);
}

// Devuelve el identificador fijo del planeta segun la operacion.
function idPlanetaPorOperacion(operacion) {
    if (operacion === "resta") return "id_planeta_resta";
    if (operacion === "multiplicacion") return "id_planeta_multiplicacion";
    if (operacion === "division") return "id_planeta_division";
    return "id_planeta_suma";
}

// Registra un jugador y conserva su ID si ya habia sido registrado.
function guardarJugador(nombre) {
    var jugadorAnterior = obtenerJugador();
    var nombreNormalizado = normalizarNombreJugador(nombre);
    var jugadores = obtenerListaJugadores();
    var jugadorEncontrado = buscarJugadorPorNombre(nombre, jugadores);
    var idJugador = null;

    if (jugadorAnterior && jugadorAnterior.nombre &&
        normalizarNombreJugador(jugadorAnterior.nombre) === nombreNormalizado) {
        idJugador = jugadorAnterior.id_jugador;
    }

    if (!idJugador && jugadorEncontrado) {
        idJugador = jugadorEncontrado.id_jugador;
    }

    if (!idJugador) {
        idJugador = generarIdJugador();
    }

    var jugador = {
        id_jugador: idJugador,
        nombre: nombre,
        personaje: personajeSeleccionado
    };

    jugadores = actualizarJugadorEnLista(jugador, jugadores);
    persistirJugadorActivo(jugador, jugadores);
    return jugador;
}

// Recupera los datos del jugador activo y asigna ID a perfiles antiguos.
function obtenerJugador() {
    var datos = MathKidsRepositorio.obtener("mathkids_jugador");

    if (datos === null) {
        return null;
    }

    try {
        var jugador = JSON.parse(datos);

        if (!jugador || typeof jugador !== "object") {
            return null;
        }

        if (!jugador.id_jugador) {
            jugador.id_jugador = generarIdJugador();
            MathKidsRepositorio.guardarJSON("mathkids_jugador", jugador);
        }

        return jugador;
    } catch (error) {
        console.log("No se pudieron recuperar los datos del jugador.");
        return null;
    }
}

// Activa los botones para elegir personaje.
function inicializarSeleccionPersonajes() {
    var tarjetas = document.querySelectorAll(".tarjeta-personaje");

    for (var i = 0; i < tarjetas.length; i++) {
        tarjetas[i].addEventListener("click", function () {
            seleccionarPersonaje(this.getAttribute("data-personaje"), this);
        });
    }
}

// Devuelve el dibujo correspondiente al personaje.
function avatarDe(personaje) {
    var avatares = {
        robot: "🤖",
        alienigena: "👽",
        astronauta: "👨‍🚀"
    };

    return avatares[personaje] || avatares.astronauta;
}

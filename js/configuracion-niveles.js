/* MATHKIDS - CONFIGURACION COMPARTIDA DE NIVELES */

// Los valores de tiempo y dificultad se mantienen en un solo lugar.
// Si se necesita ajustar un nivel, se modifica esta tabla.
var CONFIG_NIVELES = {
    facil: {
        nombre: "Fácil",
        tiempo: 120,
        maximos: {
            suma: 10,
            resta: 20,
            multiplicacion: 3,
            division: 5
        }
    },
    intermedio: {
        nombre: "Intermedio",
        tiempo: 90,
        maximos: {
            suma: 50,
            resta: 100,
            multiplicacion: 6,
            division: 10
        }
    },
    avanzado: {
        nombre: "Avanzado",
        tiempo: 60,
        maximos: {
            suma: 100,
            resta: 500,
            multiplicacion: 10,
            division: 12
        }
    }
};

// Devuelve la configuracion del nivel solicitado.
// Si el nivel no existe, utiliza Fácil como nivel predeterminado.
function configuracionDelNivel(nivel) {
    return CONFIG_NIVELES[nivel] || CONFIG_NIVELES.facil;
}

function nombreNivel(nivel) {
    return configuracionDelNivel(nivel).nombre;
}

function tiempoNivel(nivel) {
    return configuracionDelNivel(nivel).tiempo;
}

function maximoOperacion(nivel, operacion) {
    var configuracion = configuracionDelNivel(nivel);
    return configuracion.maximos[operacion];
}

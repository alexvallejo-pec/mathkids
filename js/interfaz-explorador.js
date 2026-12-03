/* MATHKIDS - ACTUALIZACION DE IDENTIDAD DEL EXPLORADOR */

/*
 * Centraliza la actualización del nombre y avatar del jugador en la interfaz.
 * Los valores predeterminados son opcionales: si no se envían y no hay jugador,
 * la pantalla conserva el comportamiento de no modificar esos elementos.
 */
var MathKidsInterfaz = {
    actualizarIdentidadExplorador: function (jugador, idNombre, idAvatar, nombrePredeterminado, avatarPredeterminado) {
        var nombre = document.getElementById(idNombre);
        var avatar = document.getElementById(idAvatar);

        if (jugador) {
            if (nombre) nombre.textContent = jugador.nombre;
            if (avatar) avatar.textContent = avatarDe(jugador.personaje);
            return;
        }

        if (nombrePredeterminado !== undefined && nombrePredeterminado !== null) {
            if (nombre) nombre.textContent = nombrePredeterminado;
        }

        if (avatarPredeterminado !== undefined && avatarPredeterminado !== null) {
            if (avatar) avatar.textContent = avatarPredeterminado;
        }
    }
};

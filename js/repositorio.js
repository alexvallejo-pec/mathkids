/* MATHKIDS - REPOSITORIO DE ALMACENAMIENTO */

// Este objeto centraliza el acceso a localStorage.
// Las demas partes del proyecto usan estos metodos en lugar de acceder
// directamente al almacenamiento del navegador.
var MathKidsRepositorio = {
    obtener: function (clave) {
        return localStorage.getItem(clave);
    },

    guardar: function (clave, valor) {
        localStorage.setItem(clave, valor);
    },

    eliminar: function (clave) {
        localStorage.removeItem(clave);
    },

    obtenerJSON: function (clave, valorPredeterminado) {
        var texto = this.obtener(clave);

        if (texto === null) {
            return valorPredeterminado;
        }

        return JSON.parse(texto);
    },

    guardarJSON: function (clave, valor) {
        this.guardar(clave, JSON.stringify(valor));
    }
};

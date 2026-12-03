/* MATHKIDS - NAVEGACION ENTRE PAGINAS */

var MathKidsNavegacion = {
    paginasPermitidas: [
        "index.html",
        "registro.html",
        "mapa.html",
        "dificultad.html",
        "juego.html",
        "resultados.html",
        "historial.html"
    ],

    irA: function (pagina) {
        if (this.paginasPermitidas.indexOf(pagina) !== -1) {
            window.location.href = pagina;
        }
    }
};

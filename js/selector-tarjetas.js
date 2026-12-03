/* MATHKIDS - SELECTOR REUTILIZABLE DE TARJETAS */
var MathKidsSelectorTarjetas = {
    inicializar: function (selector, atributo, valorPredeterminado, alSeleccionar) {
        var tarjetas = document.querySelectorAll(selector);
        var valorSeleccionado = valorPredeterminado;

        // Conserva la tarjeta que ya aparece seleccionada en el HTML.
        for (var i = 0; i < tarjetas.length; i++) {
            if (tarjetas[i].classList.contains("seleccionado")) {
                valorSeleccionado = tarjetas[i].getAttribute(atributo);
                break;
            }
        }

        function actualizarSeleccion(tarjetaElegida) {
            for (var j = 0; j < tarjetas.length; j++) {
                var esSeleccionada = tarjetas[j] === tarjetaElegida;
                if (esSeleccionada) {
                    tarjetas[j].classList.add("seleccionado");
                } else {
                    tarjetas[j].classList.remove("seleccionado");
                }
                tarjetas[j].setAttribute("aria-pressed", esSeleccionada ? "true" : "false");
            }
        }

        for (var k = 0; k < tarjetas.length; k++) {
            (function (tarjeta) {
                tarjeta.addEventListener("click", function () {
                    valorSeleccionado = tarjeta.getAttribute(atributo);
                    actualizarSeleccion(tarjeta);
                    if (typeof alSeleccionar === "function") {
                        alSeleccionar(valorSeleccionado);
                    }
                });
            })(tarjetas[k]);
        }

        // Sincroniza el estado accesible inicial con la tarjeta marcada en HTML.
        for (var m = 0; m < tarjetas.length; m++) {
            var esInicial = tarjetas[m].getAttribute(atributo) === valorSeleccionado;
            tarjetas[m].setAttribute("aria-pressed", esInicial ? "true" : "false");
            if (esInicial) {
                tarjetas[m].classList.add("seleccionado");
            } else {
                tarjetas[m].classList.remove("seleccionado");
            }
        }

        return valorSeleccionado;
    }
};

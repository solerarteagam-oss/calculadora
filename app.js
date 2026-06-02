const resultado = document.getElementById("resultado");
const botones = document.querySelectorAll("button");

resultado.value = "0";

botones.forEach((boton) => {
    boton.addEventListener("click", () => {

        const valor = boton.textContent;

        // Botón C
        if (valor === "C") {
            resultado.value = "0";
            return;
        }

        // Botón borrar ←
        if (valor === "←") {
            if (resultado.value.length > 1) {
                resultado.value = resultado.value.slice(0, -1);
            } else {
                resultado.value = "0";
            }
            return;
        }

        // Botón porcentaje
        if (valor === "%") {
            resultado.value = parseFloat(resultado.value) / 100;
            return;
        }

        // Botón igual
        if (valor === "=") {
            try {

                let expresion = resultado.value
                    .replace(/x/g, "*")
                    .replace(/÷/g, "/");

                // División por cero
                if (expresion.includes("/0")) {
                    throw new Error("División por cero");
                }

                let calculo = eval(expresion);

                if (!isFinite(calculo)) {
                    throw new Error("Error matemático");
                }

                resultado.value = calculo;

                // Reiniciar a 0 después de 3 segundos
                setTimeout(() => {
                    resultado.value = "0";
                }, 3000);

            } catch (error) {
                resultado.value = "Error";

                setTimeout(() => {
                    resultado.value = "0";
                }, 2000);
            }

            return;
        }

        // Validar operador al inicio
        const operadores = ["+", "-", "x", "/", "%"];

        if (
            resultado.value === "0" &&
            operadores.includes(valor)
        ) {
            alert("El formato usado no es válido!");
            return;
        }

        // No permitir más de un punto decimal
        if (valor === ".") {
            if (resultado.value.includes(".")) {
                return;
            }
        }

        // Reemplazar 0 inicial
        if (resultado.value === "0") {

            if (valor === ".") {
                resultado.value = "0.";
            } else {
                resultado.value = valor;
            }

        } else {
            resultado.value += valor;
        }

    });
});




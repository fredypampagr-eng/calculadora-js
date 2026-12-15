const pantalla = document.getElementById("pantalla");
const botones = document.querySelectorAll(".btn");

let operacion = "";

function calcular(expresion) {
  const limpio = expresion.trim();
  if (!limpio) {
    return "";
  }

  const soloCaracteresValidos = /^[0-9+\-*/.]+$/;
  if (!soloCaracteresValidos.test(limpio)) {
    return "Error";
  }

  try {
    const resultado = Function(`"use strict"; return (${limpio});`)();
    if (!Number.isFinite(resultado)) {
      return "Error";
    }
    return String(Number(resultado.toFixed(8)));
  } catch {
    return "Error";
  }
}

botones.forEach((boton) => {
  boton.addEventListener("click", () => {
    const valor = boton.dataset.valor;
    const accion = boton.dataset.accion;

    if (accion === "limpiar") {
      operacion = "";
      pantalla.value = "";
      return;
    }

    if (accion === "igual") {
      const resultado = calcular(operacion);
      pantalla.value = resultado;
      operacion = resultado === "Error" ? "" : resultado;
      return;
    }

    if (valor) {
      if (pantalla.value === "Error") {
        operacion = "";
      }
      operacion += valor;
      pantalla.value = operacion;
    }
  });
});
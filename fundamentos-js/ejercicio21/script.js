const salida = document.getElementById("resultado");

function mayoresQue(array, valor) {
  return array.filter(n => n > valor);
}

document.getElementById("boton").addEventListener("click", function () {
  const numeros = document.getElementById("lista").value.split(",").map(Number);
  const valor = Number(document.getElementById("valor").value);
  salida.textContent = "Mayores que " + valor + ": " + mayoresQue(numeros, valor).join(", ");
});

const salida = document.getElementById("resultado");

function filtrarPares(array) {
  return array.filter(n => n % 2 === 0);
}

document.getElementById("boton").addEventListener("click", function () {
  const numeros = document.getElementById("lista").value.split(",").map(Number);
  salida.textContent = "Pares: " + filtrarPares(numeros).join(", ");
});

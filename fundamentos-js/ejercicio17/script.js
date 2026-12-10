const salida = document.getElementById("resultado");

document.getElementById("boton").addEventListener("click", function () {
  const numeros = document.getElementById("lista").value.split(",").map(Number);
  numeros.sort((a, b) => a - b);
  salida.textContent = "Ordenado: " + numeros.join(", ");
});

const salida = document.getElementById("resultado");

function promedio(array) {
  const suma = array.reduce((total, n) => total + n, 0);
  return suma / array.length;
}

document.getElementById("boton").addEventListener("click", function () {
  const numeros = document.getElementById("lista").value.split(",").map(Number);
  salida.textContent = "Promedio: " + promedio(numeros);
});

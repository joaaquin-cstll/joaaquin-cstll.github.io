const salida = document.getElementById("resultado");

function mayor(array) {
  return Math.max(...array);
}

document.getElementById("boton").addEventListener("click", function () {
  const numeros = document.getElementById("lista").value.split(",").map(Number);
  salida.textContent = "El mayor es " + mayor(numeros);
});

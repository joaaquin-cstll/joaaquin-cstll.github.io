const salida = document.getElementById("resultado");

function azar(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

document.getElementById("boton").addEventListener("click", function () {
  const min = Number(document.getElementById("min").value);
  const max = Number(document.getElementById("max").value);
  const numero = azar(min, max);
  console.log(numero);
  salida.textContent = "azar(" + min + ", " + max + ") -> " + numero;
});

const salida = document.getElementById("resultado");

function revertir(cadena) {
  return cadena.split("").reverse().join("");
}

document.getElementById("boton").addEventListener("click", function () {
  const texto = document.getElementById("texto").value;
  salida.textContent = revertir(texto);
});

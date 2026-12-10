const salida = document.getElementById("resultado");

function convertir(texto) {
  return "Mayúsculas: " + texto.toUpperCase() + "\nMinúsculas: " + texto.toLowerCase();
}

document.getElementById("boton").addEventListener("click", function () {
  const texto = document.getElementById("texto").value;
  salida.textContent = convertir(texto);
});

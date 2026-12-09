const salida = document.getElementById("resultado");

document.getElementById("boton").addEventListener("click", function () {
  const frase = document.getElementById("frase").value.trim();
  const palabras = frase.split(" ");
  salida.textContent = "La frase tiene " + palabras.length + " palabras";
});

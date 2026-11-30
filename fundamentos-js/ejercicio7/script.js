const salida = document.getElementById("resultado");

function contarVocales(palabra) {
  const vocales = "aeiouáéíóú";
  let total = 0;
  for (let i = 0; i < palabra.length; i++) {
    if (vocales.includes(palabra[i].toLowerCase())) {
      total++;
    }
  }
  return total;
}

document.getElementById("boton").addEventListener("click", function () {
  const palabra = document.getElementById("palabra").value;
  salida.textContent = palabra + " tiene " + contarVocales(palabra) + " vocales";
});

const salida = document.getElementById("resultado");

function palabraMasLarga(frase) {
  const palabras = frase.split(" ");
  let larga = "";
  for (let i = 0; i < palabras.length; i++) {
    if (palabras[i].length > larga.length) {
      larga = palabras[i];
    }
  }
  return larga;
}

document.getElementById("boton").addEventListener("click", function () {
  const frase = document.getElementById("frase").value;
  salida.textContent = "La palabra más larga es: " + palabraMasLarga(frase);
});

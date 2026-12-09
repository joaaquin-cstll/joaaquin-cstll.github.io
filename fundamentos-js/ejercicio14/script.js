const salida = document.getElementById("resultado");

function esPalindromo(palabra) {
  const invertida = palabra.split("").reverse().join("");
  return palabra === invertida;
}

document.getElementById("boton").addEventListener("click", function () {
  const palabra = document.getElementById("palabra").value.toLowerCase();
  if (esPalindromo(palabra)) {
    salida.textContent = palabra + " es un palíndromo";
  } else {
    salida.textContent = palabra + " no es un palíndromo";
  }
});

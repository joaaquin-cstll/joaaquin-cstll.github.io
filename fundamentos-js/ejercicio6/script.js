const salida = document.getElementById("resultado");

document.getElementById("boton").addEventListener("click", function () {
  const numero = Number(document.getElementById("numero").value);
  const tipo = numero % 2 === 0 ? "par" : "impar";
  salida.textContent = numero + " es " + tipo;
});

const salida = document.getElementById("resultado");

document.getElementById("boton").addEventListener("click", function () {
  const numeros = [];
  for (let i = 0; i < 100; i++) {
    numeros.push(Math.floor(Math.random() * 20) + 1);
  }
  const distintos = new Set(numeros);
  console.log(numeros);
  salida.textContent = "Números: " + numeros.join(", ") + "\n\nHan aparecido " + distintos.size + " números distintos de 20";
});

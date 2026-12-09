const salida = document.getElementById("resultado");

function esPrimo(num) {
  if (num < 2) return false;
  for (let i = 2; i < num; i++) {
    if (num % i === 0) return false;
  }
  return true;
}

document.getElementById("boton").addEventListener("click", function () {
  const limite = Number(document.getElementById("limite").value);
  const primos = [];
  for (let n = 1; n <= limite; n++) {
    if (esPrimo(n)) primos.push(n);
  }
  salida.textContent = "Primos: " + primos.join(", ");
});

const salida = document.getElementById("resultado");

function celsiusAFahrenheit(celsius) {
  return (celsius * 9 / 5) + 32;
}

document.getElementById("boton").addEventListener("click", function () {
  const celsius = Number(document.getElementById("celsius").value);
  salida.textContent = celsius + " °C = " + celsiusAFahrenheit(celsius) + " °F";
});

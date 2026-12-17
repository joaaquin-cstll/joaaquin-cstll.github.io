import { renderizarLista } from "../src/dom.js";
import {
  calcularPromedio,
  contarPalabras,
  esPar,
  invertirTexto,
  sumar,
} from "../src/utilidades.js";

/**
 * RETO AUTÓNOMO
 * Suite refactorizada y ampliada para cubrir src/utilidades.js y src/dom.js,
 * incluyendo casos borde y aserciones claras.
 * Ejecuta con: npm run test:reto
 */

describe("sumar", () => {
  it("suma dos números positivos correctamente", () => {
    expect(sumar(2, 2)).toBe(4);
  });

  it("suma números negativos", () => {
    expect(sumar(-5, -3)).toBe(-8);
  });

  it("mantiene el valor al sumar cero", () => {
    expect(sumar(10, 0)).toBe(10);
  });
});

describe("esPar", () => {
  it("devuelve true para números pares positivos y negativos", () => {
    expect(esPar(2)).toBe(true);
    expect(esPar(-4)).toBe(true);
  });

  it("devuelve false para números impares positivos y negativos", () => {
    expect(esPar(3)).toBe(false);
    expect(esPar(-7)).toBe(false);
  });
});

describe("invertirTexto", () => {
  it("invierte un texto con signos y números", () => {
    expect(invertirTexto("abc123!")).toBe("!321cba");
  });
});

describe("calcularPromedio", () => {
  it("redondea el promedio a dos decimales", () => {
    expect(calcularPromedio([10, 10, 9])).toBe(9.67);
  });

  it("calcula el promedio con números negativos", () => {
    expect(calcularPromedio([-4, 2])).toBe(-1);
  });
});

describe("contarPalabras", () => {
  it("devuelve 0 para una cadena vacía", () => {
    expect(contarPalabras("")).toBe(0);
  });

  it("devuelve 0 cuando solo hay espacios en blanco", () => {
    expect(contarPalabras("   \t\n  ")).toBe(0);
  });

  it("cuenta palabras separadas por tabulaciones y saltos de línea", () => {
    expect(contarPalabras("uno\tdos\ntres")).toBe(3);
  });
});

describe("renderizarLista", () => {
  it("crea una lista ul.lista-tareas con los elementos indicados y la devuelve", () => {
    const contenedor = document.createElement("div");

    const lista = renderizarLista(contenedor, ["Comprar pan", "Estudiar tests"]);

    expect(lista.tagName).toBe("UL");
    expect(lista.className).toBe("lista-tareas");
    expect(contenedor.querySelector("ul.lista-tareas")).toBe(lista);

    const items = Array.from(lista.querySelectorAll("li"));
    expect(items).toHaveLength(2);
    expect(items[0].textContent).toBe("Comprar pan");
    expect(items[1].textContent).toBe("Estudiar tests");
  });

  it("limpia el contenido previo del contenedor antes de renderizar", () => {
    const contenedor = document.createElement("div");
    contenedor.innerHTML = "<p>Contenido anterior</p>";

    const lista = renderizarLista(contenedor, ["Nuevo elemento"]);

    expect(contenedor.querySelector("p")).toBeNull();
    expect(contenedor.children).toHaveLength(1);
    expect(contenedor.childNodes).toHaveLength(1);
    expect(contenedor.firstElementChild).toBe(lista);
  });

  it("renderiza una lista vacía cuando no recibe elementos", () => {
    const contenedor = document.createElement("div");

    const lista = renderizarLista(contenedor, []);

    expect(lista.tagName).toBe("UL");
    expect(lista.className).toBe("lista-tareas");
    expect(lista.querySelectorAll("li")).toHaveLength(0);
    expect(contenedor.contains(lista)).toBe(true);
  });
});

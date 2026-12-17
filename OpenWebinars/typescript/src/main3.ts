// Tipos de datos avanzados

// Unión:

let myId: number | string = 1234;
myId = "Hola";

type id = number | string;

let userId: id = 1234;

let myArr: (number | string | boolean)[] = [10, 20, 30];
myArr = [40, 50, "str1", "str2", true, false];

// Literal:

type stateLoading = "loading";
type stateError = "error";

let loading: stateLoading = "loading";
let error: stateError = "error";

type state = stateLoading | stateError;

let state: state = "loading";

type movie = {
    title: string;
    duration: number;
    hasOscars: boolean;
}

const esdla: movie = {
    title: "El Señor de los anillos",
    duration: 240,
    hasOscars: true
}

// Intersection:

type book = {
  title: string;
  pages: number;
}

type bookAdaptation = movie & book;

const harryPotter: bookAdaptation = {
    title: "Harry Potter",
    pages: 300,
    duration: 120,
    hasOscars: false
}

type numStr = number & string;

let a : numStr;
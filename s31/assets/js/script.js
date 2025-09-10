let fruits1 = [
  "apple",
  "banana",
  "cherry",
  "pineapple",
  "mango",
  "grape",
  "orange",
];

let fruits2 = [
  "arroz",
  "frijoles",
  "carne",
  "pescado",
  "pollo",
  "verduras",
  "ensalada",
];
let name = prompt("Ingresa tu nombre");
console.log("Hola " + name + ", bienvenido a mi sitio web");

let num1 = parseInt(prompt("Ingresa un número "));
let num2 = parseInt(prompt("Ingresa otro número "));
let suma = num1 + num2;
console.log("La suma de " + num1 + " y " + num2 + " es: " + suma);
console.log(`${num1} + ${num2} = ${num1 + num2}`);
// - parseFloat() ->para decimales

let num = parseInt(prompt("Ingresa un número"));
if (num % 2 === 0) {
  console.log(`${num} es un número par`);
} else {
  console.log(`${num} es un número impar`);
}
//otra forma
console.log(`${num} es ${num % 2 === 0 ? "par" : "impar"}.`);

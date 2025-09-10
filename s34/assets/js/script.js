let fruits = ["apple", "banana", "cherry"];
console.log(fruits);
//añadir elemento
fruits.push("grape");
console.log(fruits);
//eliminar el ultimo elemento
console.log("pop");
let lastItem = fruits.pop();
console.log(fruits);
//agregar primer elemento
console.log("unshift");
fruits.unshift("kiwi");
console.log(fruits);
//quitar primer elemento
console.log("shift");
let firstItem = fruits.shift();
console.log(fruits);
//quita elementos en medio
console.log("splice");
fruits.splice(1, 1);
console.log(fruits);
//tiene elemento-booleano
console.log("includes");
console.log(fruits.includes("banana"));
console.log(fruits.includes("watermelon"));
//buscar indice, sino encuentra "-1"
console.log("indexOf");
console.log(fruits.indexOf("cherry"));
console.log(fruits.indexOf("watermelon"));
//join-arreglos en string
console.log("join");
let fruitString = fruits.join(", ");
console.log(fruitString);
//split-string en arreglos
console.log("split");
let fruitArray = fruitString.split(", ");
console.log(fruitArray);
//otro caracter
console.log(fruits.join(" - "));
console.log(fruits.join(" * "));
console.log(fruits.join(" / "));
//todo a string
let randomFruits = ["mango", "peach", "pear"];
console.log(randomFruits.join());
//recalcar arreglo
fruits = ["apple", "banana", "cherry"];
console.log("ARREGLO ORIGINAL");
console.log(fruits);

console.log("slice");
//sirve para copiar una parte del arreglo. Por opción indica indice de "fin", no toma este <=
//corta desde el indice 0 hasta el 2 (no incluye el 2)
let citrus = fruits.slice(0, 2);
console.log(citrus);
//corta desde el indice 1 hasta el final
let slicedFruits = fruits.slice(1);
console.log(slicedFruits);

console.log("splice");
fruits.splice(1, 0, "kiwi", "mango"); //desde el indice 1, borra 0 elementos y agrega kiwi y mango
console.log(fruits);

let nums = [1, 2, 3, 4, 5, 6, 7, 8, 9];
console.log(nums);
//retorna copia y aplica funcion a cada elemento
let numsMap = nums.map((x) => x * 2);
console.log(numsMap);
let numsToString = nums.map((x) => `Numero: ${x}`);
console.log(numsToString);
//filtra elementos que cumplen la condicion
let filteredNums = nums.filter((x) => x % 2 === 0);
console.log(filteredNums);
//reduce acumula los valores en un solo valor
let sumAllElements = nums.reduce((a, b) => a + b, 0);
console.log(sumAllElements);
let multiplyAllElements = nums.reduce((a, b) => a * b, 1);
console.log(multiplyAllElements);

console.log("Math.round()"); //redondea al entero mas cercano
console.log(Math.round(4.6));
console.log(Math.round(4.4));

console.log("Math.ceil()"); //redondea al entero mayor
console.log(Math.ceil(4.1));

console.log("Math.floor()"); //redondea al entero menor
console.log(Math.floor(4.9));

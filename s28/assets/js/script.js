console.log("FUNCIONES");
function mostrarNumeros() {
    console.log(1);
    console.log(2);
    console.log(3);
    console.log(4);
    console.log(5);
    console.log(6);
    console.log(7);
    console.log(8);
    console.log(9);
    console.log(10);
}
mostrarNumeros ();
mostrarNumeros ();
mostrarNumeros ();

function addTwoNumbers(x,y) {
    console.log(`Primer parametro: ${x}`);
    console.log(`Segundo parametro: ${y}`);
    let result = x + y;
    console.log(`El resultado de ${x} + ${y} =${result}`);
}
let num1 = 4;
let num2 = 6;
addTwoNumbers(num1,num2);

function greet(targetname) {
    let message = `Hola ${targetname}, bienvenido!`;
    return message;
}
let name = "Juan";
let greetMessage = greet(name);
console.log(greetMessage);
console.log(greet("Juan"));

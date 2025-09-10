let nombre ="Michelle" ;
if (nombre.length < 5 ) {
    console.log("Que nombre tan corto tienes.");
}

nombre="Elizabeth";
if(nombre.length > 7 ) {
    console.log("Que nombre tan largo tienes.");
} else {
    console.log("Tu nombre no es muy largo.");
}

let edad = 25; 
let estaEnUSA = true;
if (edad > 21 && estaEnUSA) {
    console.log("Puedes comprar alcohol en USA.");
    
} 

let numeroDia = 3;
switch (numeroDia) {
    case 1:
        console.log("Domingo.");
        break;
    case 2:
        console.log("Lunes.");
        break;
    case 3:
        console.log("Martes.");
        break;  
    case 4: 
        console.log("Miércoles.");
        break;
    case 5:
            console.log("Jueves.");
            break;  
    case 6:
            console.log("Viernes.");
            break;
    case 7:
        console.log("Sábado."); 
        break;
}
    
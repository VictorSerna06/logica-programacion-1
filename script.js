// Solicita números al usuario
const prompt = require("prompt-sync")();

const mensaje = "****** ¡Bienvenido! Este programa compara 3 números ******"

console.log(mensaje);

const numeroUno = prompt("Ingresa el primer número: ");
const numeroDos = prompt("Ingresa el segundo número: ");
const numeroTres = prompt("Ingresa el tercer número: ");

let num1, num2, num3;

if (!isNaN(Number(numeroUno)) && !isNaN(Number(numeroDos)) && !isNaN(Number(numeroTres))) {
    num1 = parseFloat(numeroUno);
    num2 = parseFloat(numeroDos);
    num3 = parseFloat(numeroTres);
} else { 
    console.log("Todos los valores ingresados deber ser números.");
    return;
}

const numeros = [
    num1,
    num2,
    num3
];

numeros.sort((a, b) => a - b);

console.log();

console.log(`El número mayor es: ${numeros[2]}`);
console.log(`El número del centro es: ${numeros[1]}`);
console.log(`El número menor es: ${numeros[0]}`);
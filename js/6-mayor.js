// Escribe un programa que pida dos números y escriba en la pantalla cual es el mayor.


const num1 = parseInt(prompt("Ingresa un numero"));

const num2 = parseInt(prompt("Ingresa un numero mayor al primero"));

if (num1 > num2) {
    alert("El primer número es mayor");
} else {
    alert("El segundo número es mayor");
}
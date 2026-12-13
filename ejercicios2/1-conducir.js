// Escribir un programa que solicite la edad y si es mayor de 18 años mostrar un mensaje que ya puede conducir, si la edad ingresada no es un número válido indicarlo en un mensaje.

const edad = parseInt(prompt("Ingresa tu edad"));

if (isNaN(edad)) {
    alert("El numero ingresado no es un numero valido");
} else {
    if (edad >= 18) {
        alert("Ya puedes conducir");
    } else {
        alert("No puedes conducir");
    }
}
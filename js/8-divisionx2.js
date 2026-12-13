// Escribe un programa que pida un número y diga si es divisible por 2


const division = parseInt(prompt("Ingresa un numero para verificar si se puede dividir por 2"))

if (division % 2 === 0) {
    alert("El numero " + division + " es divisible por 2");
} else {
    alert("El numero " + division + " no es divisible por 2");
}
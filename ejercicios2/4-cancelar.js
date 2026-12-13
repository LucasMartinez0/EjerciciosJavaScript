// Realiza un script que pida números hasta que se pulse “cancelar”. Si no es un número deberá indicarse con un «alert» y seguir pidiendo números. Al salir con “cancelar” deberá indicarse la suma total de los números introducidos.
let suma = 0;
let numero;

while (true) {
    numero = prompt("Introduce un número o pulsa 'cancelar' para salir:");
    
    if (numero === null || numero === "") {
        break;
    }

    if (isNaN(numero)) {
        alert("No es un número válido.");
    } else {
        suma += parseInt(numero);
    }
}

alert("La suma total de los números introducidos es: " + suma);
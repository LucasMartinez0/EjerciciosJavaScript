//  Escribe un programa que pida 3 números y escriba en la pantalla el mayor de los tres.

const primero = parseFloat(prompt("Ingresa un numero"));

const segundo = parseFloat(prompt("Ingresa un numero mayor o igual al primero"));

const tercer = parseFloat(prompt("Ingresa un numero similar o mayor al segundo"));

if (primero > segundo && primero > tercer) {
    alert("El primer numero es mayor");
} else if (segundo > tercer && segundo > primero) {
    alert("El segundo numero es mayor");
} else if (tercer > primero && tercer > segundo){
    alert("El tercer numero es mayor");
}

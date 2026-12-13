// Realiza un script que pida cadenas de texto  hasta que se pulse “cancelar”. Al salir con “cancelar” deben mostrarse todas las cadenas concatenadas con un guión -.

 let cadena = prompt("Ingresa un texto (presiona cancelar para salir)");
 let resultado = "";

 while (cadena !== null) {
   resultado += cadena + " - ";
   cadena = prompt("Ingresa un texto (presiona cancelar para salir)");
 }

 alert("Las textos ingresados son: " + resultado.slice(0, -3));
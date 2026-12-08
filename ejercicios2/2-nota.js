// Escribir un programa que solicite una nota (número) de 0  a 10. Luego mostrar la calificación en un alert según los siguientes rangos de nota:

const nota = parseInt(prompt("Ingresa la nota de tu examen (0 a 10)"));

if (isNaN(nota) || nota < 0 || nota > 10) {
    alert("Por favor, ingresa una nota válida (0 a 10).");
} else {
    if (nota >= 10) {
        alert("Sobresaliente");
    } else if (nota >= 9 || nota >= 8) {
        alert("Notable");
    } else if (nota >= 7)  {
        alert("Bien");
    }  else if (nota >= 6 || nota >= 5) {
        alert("Suficiente");
    } else if (nota >= 4 || nota >= 3){
        alert("Insuficiente");
    } else if (nota >= 0 || nota >= 2){
        alert("Muy deficiente"); 
    }
}
// Pedir número
let input = prompt("Ingrese un número:");

// Convertir a número
let numero = Number(input);

// Validar
if (isNaN(numero) || numero < 0) {
    console.log("Error: número inválido");

    document.getElementById("resultado").innerText =
        "Error: ingrese un número válido mayor o igual a 0";

} else {

    // Calcular factorial
    let factorial = 1;

    for (let i = 1; i <= numero; i++) {
        factorial = factorial * i;
    }

    // Mostrar resultado
    console.log("El factorial de " + numero + " es " + factorial);

    document.getElementById("resultado").innerText =
        "El factorial de " + numero + " es " + factorial;
}
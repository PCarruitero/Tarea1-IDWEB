let num1=parseFloat(prompt("Ingrese el primer numero: "));
let num2=parseFloat(prompt("Ingrese el segundo numero: "));
let num3=parseFloat(prompt("Ingrese el tercer numero: "));
if (num1>num2) {
    let mayor=num1;
} else {
    if (num2>num3) {
        mayor=num2;
    } else {
        mayor=num3;
    }
}
console.log("El mayor de los 3 numeros es: "+mayor);
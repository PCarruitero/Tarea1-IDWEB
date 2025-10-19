let a=parseFloat(prompt("Ingrese la longitud del primer lado: "));
let b=parseFloat(prompt("Ingrese la longitud del segundo lado: "));
let c=parseFloat(prompt("Ingrese la longitud del tercer lado: "));
if (a+b>c && a+c>b && b+c>a) {
    if (a===b && b===c) {
        console.log("El triangulo es equilatero");
    } 
    else if (a===b || a===c || b===c) {
        console.log("El triangulo es isosceles");
    } 
    else {
        console.log("El triangulo es escaleno");
    }
} else {
    console.log("Las longitudes no forman un triangulo");
}

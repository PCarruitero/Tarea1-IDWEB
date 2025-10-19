let nota1=parseFloat(prompt("Ingrese primera nota: "));
let prom1=parseFloat(prompt("Ingrese el % de la primera nota: "));
let nota2=parseFloat(prompt("Ingrese segunda nota: "));
let prom2=parseFloat(prompt("Ingrese el % de la segunda nota: "));
let nota3=parseFloat(prompt("Ingrese tercera nota: "));
let prom3=parseFloat(prompt("Ingrese el % de la tecera nota: "));
let promedio=(nota1*prom1+nota2*prom2+nota3*prom3)/(prom1+prom2+prom3);
console.log("El promedio ponderado es: "+promedio.toFixed(2))
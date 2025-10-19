let capital=parseFloat(prompt("Ingrese el capital: "));
let tasader=parseFloat(prompt("Ingrese la tasa de interes: "));
let años=parseFloat(prompt("Ingrese el numero de años: "));
let monto=capital+(capital*((1+tasader/100)**años));
console.log("El monto total es: "+monto);
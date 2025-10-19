let n=parseInt(prompt("Ingrese un numero n:"));
let primos = [];
for (let i=2;i<=n;i++) {
  let esPrimo=true;
  for (let j=2;j<i;j++) {
    if (i%j===0) {
      esPrimo=false;
      break;
    }
  }
  if (esPrimo) {
    primos.push(i);
  }
}
console.log("Números primos hasta "+n+":\n"+primos.join(", ")+"\nCantidad: "+primos.length);

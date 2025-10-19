let n=parseInt(prompt("Ingrese el numero de elementos Fibonacci: "));
let a=0;
let b=1;
let c;
if (n>0) {
  let resultado="Serie de Fibonacci:\n";
  for (let i=1;i<=n;i++) {
    resultado+=a+" ";
    c=a+b;
    a=b;
    b=c;
  }
  console.log(resultado);
} else {
  console.log("Por favor ingrese un numero mayor que 0");
}

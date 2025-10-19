let secreto=Math.floor(Math.random()*100)+1;
let intentos=6;
let adivino=false;
for (let i=1;i<=intentos;i++) {
  let numero=parseInt(prompt("Intento "+i+" de "+intentos+"\nAdivina el número (1-100):"));
  if (numero===secreto) {
    console.log("Adivinaste en "+i+" intentos");
    adivino=true;
    break;
  } else if (numero<secreto) {
    console.log("El numero secreto es mayor");
  } else {
    alert("El numero secreto es menor");
  }
}
if (!adivino) {
  console.log("El numero secreto era: "+secreto);
}

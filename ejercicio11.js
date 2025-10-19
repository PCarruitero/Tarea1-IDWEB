let n=parseInt(prompt("Cuantos numeros desea ingresar?"));
let numeros=[];
let suma=0;
for (let i=0;i<n;i++) {
  let num=parseFloat(prompt("Ingrese el número "+(i+1)+": "));
  numeros.push(num); 
  suma+=num; 
}
let promedio = suma / n;
console.log("Números ingresados: "+numeros.join(", ")+
"\nSuma total: "+suma.toFixed(2)+"\nPromedio: "+promedio.toFixed(2));

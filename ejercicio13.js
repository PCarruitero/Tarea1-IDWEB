let suma=0;
let contador=0;
let mayores=0;
let edad;
do {
  edad = parseInt(prompt("Ingrese una edad (numero negativa para cerrar):"));
  if (edad>=0) {
    suma+=edad;
    contador++;
    if (edad>=18) {
      mayores++;
    }
  }
} while (edad>=0);
if (contador>0) {
  let promedio=suma/contador;
  console.log("Promedio de edades: "+promedio.toFixed(2)+"\nMayores de edad: "+mayores);
} else {
  console.log("No se ingresaron edades validas");
}

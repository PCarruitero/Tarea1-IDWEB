let peso=parseFloat(prompt("Ingrese el peso (kg): "));
let estatura=parseFloat(prompt("Ingrese su estatura (m): "));
let imc=peso/(estatura**2);
if (imc<18.5) {
    console.log("Bajo peso con: "+imc);
} else {
    if (imc>=18.5 && imc<25) {
        console.log("Peso normal con: "+imc);
    } else {
        if (imc>=25 && imc<30) {
            console.log("Sobrepeso con: "+imc);
        } else {
            console.log("Obesidad con: "+imc);
        }
    }
}
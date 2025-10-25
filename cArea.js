
import readline from 'readline';

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function calcularArea(Base, Altura){

    let calculo = (Base * Altura);
    return calculo;
}

rl.question(`Ingrese la base del rectangulo:`, Base=>{
    rl.question(`Ingrese la altura del rectangulo:`, Altura=>{

        let result = calcularArea(Base, Altura);
        console.log(`El area del rectangulo es: ${result}`);
        console.log(`El area del rectangulo es: `, calcularArea(Base, Altura));
        rl.close();
    })
})
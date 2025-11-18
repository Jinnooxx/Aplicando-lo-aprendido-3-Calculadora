import { calculadora } from "./calculadora";
import { pedirNumero, pausar, limpiar } from "../helpers/inputs";
import { mostrarMenu } from "./menu";
const prompt = require("prompt-sync")();


const calc = new calculadora();



export function acciones(): void {

    let salir: boolean = true;
    let num1;
    let num2;


    do {

        let opcion = mostrarMenu();

        switch (opcion) {

            case 1:
                num1 = pedirNumero("Primer número: ");
                num2 = pedirNumero("Segundo número: ");
                console.log("Resultado:", calc.sumar(num1, num2));
                pausar(); limpiar();
                break;

            case 2:
                num1 = pedirNumero("Por favor elija el primer numero a restar: ");
                num2 = pedirNumero("Por favor elija el primer segundo a restar: ");
                console.log("Resta: ", calc.restar(num1, num2));
                prompt();
                console.clear();
                break;
            case 3:
                num1 = pedirNumero("Por favor elija el primer numero a multiplicar: ");
                num2 = pedirNumero("Por favor elija el segundo numero a multiplicar: ");
                console.log("Suma: ", calc.multiplicar(num1, num2));
                prompt();
                console.clear();
                break;
            case 4:
                num1 = pedirNumero("Por favor elija el primer numero a dividir: ");
                num2 = pedirNumero("Por favor elija el segundo numero a dividir: ");
                console.log("Suma: ", calc.dividir(num1, num2));
                prompt();
                console.clear();
                break;
            case 0:

                salir = false;
                prompt("Saliendo del programa...")
                console.clear();
                break;
        }



    } while (salir);


}





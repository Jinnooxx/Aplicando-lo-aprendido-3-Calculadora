const prompt = require("prompt-sync")();

import { pedirNumero } from "../helpers/inputs";


export function mostrarMenu(): number {

    console.log("----Bienvenidos a la calculadora----");
    console.log("1. SUMAR");
    console.log("2. RESTAR");
    console.log("3. MULTIPLICAR");
    console.log("4. DIVIDIR");
    console.log("0. SALIR")
    return pedirNumero("Por Favor Elija una opción: ");
}
const prompt = require("prompt-sync")();


export function pedirNumero(mensaje: String): number{

    return Number(prompt(mensaje));
}

export function pausar(): void{

     prompt("Presiona Enter para continuar...");
}

export function limpiar(): void{

    console.clear();
}
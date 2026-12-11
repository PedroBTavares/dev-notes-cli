import { EOL } from "node:os";
import fs from "node:fs";       //trabalha com arquivos

import { pathNotes, author, pathInstructions } from "./constants.js";

const noteContent = process.argv[3];

export function add(){
    if(!Boolean(noteContent)){
        console.log("Não há nenhuma anotação para salvar.");
        return;
    }   //exibe erro

    const date = new Date().toLocaleString("pt-br");
    const lineNote = `[${date}] (${author}): ${noteContent}` + EOL;
    fs.appendFileSync(pathNotes, lineNote, "utf-8");
    console.log("Sua anotação foi salva.");
    //salva nota
}

export function list(){
    if(!fs.existsSync(pathNotes)){
        console.log("Ainda não existe nenhuma anotação salva.");
        return;
    }   //exibe erro

    console.log(fs.readFileSync(pathNotes, "utf-8"));
    //exibe as notas
}

export function exibInstructions(){
    console.log(fs.readFileSync(pathInstructions, "utf-8"));
}
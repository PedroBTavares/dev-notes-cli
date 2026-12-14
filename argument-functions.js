import { EOL } from "node:os";  //quebra de linha
import fs from "node:fs";       //trabalha com arquivos

import { pathNotes, author, pathInstructions, dateLength } from "./constants.js";

export function add(){
    const noteContent = process.argv[3];

    if(!Boolean(noteContent)){
        console.log("Você não digitou nenhuma anotação para salvar.");
        return;
    }   //exibe erro

    const date = new Date().toLocaleString("pt-br");
    const lineNote = `[${date}] (${author}): ${noteContent}` + EOL;
    fs.appendFileSync(pathNotes, lineNote, "utf-8");
    console.log("Sua anotação foi salva.");
    //salva anotação
}

export function list(){
    if(!fs.existsSync(pathNotes)){
        console.log("Ainda não existe nenhuma anotação salva.");
        return;
    }   //exibe erro

    console.log(fs.readFileSync(pathNotes, "utf-8"));
    //exibe as anotações
}

export function exibInstructions(){
    console.log(fs.readFileSync(pathInstructions, "utf-8"));
}

export function searchSection(){
    const noteSection = process.argv[3];

    if(!fs.existsSync(pathNotes)){
        console.log("Ainda não existe nenhuma anotação salva.");
        return;
    }   //exibe erro

    if(!Boolean(noteSection)){
        console.log("Você não digitou nenhum trecho para encontrar alguma anotação que o inclua.");
        return;
    }   //exibe erro

    const fileNotes = fs.readFileSync(pathNotes, "utf-8");
    const allNotes = fileNotes.split(/\r?\n/);
    //pega e separa as anotações

    const findedNotes = [];
    for(const note of allNotes){
        let noteContent = note.slice(dateLength);
        const indexEndInfo = noteContent.indexOf(":");
        noteContent = noteContent.slice(indexEndInfo + 2);

        if(noteContent.includes(noteSection)){
            findedNotes.push(note);
        }
    }
    //seleciona as anotações encontradas

    if(findedNotes.length === 0){
        console.log("Nenhuma anotação inclui o trecho buscado.")
    } else {
        for(const note of findedNotes){
            console.log(note);
        }
    }   //exibe as anotações encontradas
}
import { EOL } from "node:os";  //quebra de linha
import fs from "node:fs";       //trabalha com arquivos
import path from "node:path";

import { pathNotes, author, pathInstructions, dateTimeLength, pathDownloads } from "./constants.js";
import { getNotes } from "./utils.js";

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

    const allNotes = getNotes(); //pega e separa as anotações

    const findedNotes = [];
    for(const note of allNotes){
        let noteContent = note.slice(dateTimeLength);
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

export function exportJSON(){
    const pathExport = Boolean(process.argv[3]) ? process.argv[3] : pathDownloads;

    try {
        if(!fs.existsSync(pathNotes)){
            console.log("Ainda não existe nenhuma anotação salva.");
            return;
        }
        
        if(!fs.existsSync(pathExport)){
            console.log("O caminho para exportação: \"" + pathExport + "\" não existe.");
            return;
        }

        const allNotes = getNotes();

        const notesJS = [];
        for(const note of allNotes){
            const noteAuthorContent = note.slice(dateTimeLength + 2);
            const indexEndInfo = noteAuthorContent.indexOf(":");

            notesJS.push({
                dateTime: note.slice(0, dateTimeLength),
                author: noteAuthorContent.slice(0, indexEndInfo-1),
                content: noteAuthorContent.slice(indexEndInfo+2)
            })
        }
        notesJS.splice(notesJS.length-1, 1);

        const fileJSON = JSON.stringify(notesJS);
        const fileName = "notes-" + crypto.randomUUID() + ".json";

        const pathFileExport = path.join(pathExport, fileName);
        fs.writeFileSync(pathFileExport, fileJSON, "utf-8");

        console.log(`O arquivo: ${EOL + fileName + EOL}foi criado na pasta: ${EOL + pathExport}`);
    } catch (error) {
        console.log("Erro ao exportar o arquivo para o caminho: " + pathExport + EOL + error)
    }
}
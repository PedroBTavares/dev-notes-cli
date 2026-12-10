import fs, { readFileSync } from "node:fs";       //trabalha com arquivos
import path from "node:path";   //trabalha com caminhos
import { EOL } from "node:os";  //quebra de linha em diferentes sistemas

const pathNotes = path.join(import.meta.dirname, "notes.txt");  //caminho do arquivo de texto

const author = process.env.USERNAME;    //usuário que escreveu a nota

const [command, noteContent] = process.argv.slice(2); //argumentos

switch(command){
    case "--add":
        if(!Boolean(noteContent)){
            console.log("Não há nenhuma anotação para salvar.");
            break;
        }   //exibe erro

        const date = new Date().toLocaleString("pt-br");
        const lineNote = `[${date}] (${author}): ${noteContent}` + EOL;
        fs.appendFileSync(pathNotes, lineNote, "utf-8");
        console.log("Sua anotação foi salva.");
        //salva nota

        break;
    case "--list":
        if(!fs.existsSync(pathNotes)){
            console.log("Ainda não existe nenhuma anotação salva.");
            break;
        }   //exibe erro

        console.log(fs.readFileSync(pathNotes, "utf-8"));
        //exibe as notas
        
        break;
    default:
        console.log(
            "O DevNotes é uma apliacação de registro de anotações em linha de comando." + EOL+EOL +
            "Para utilizar este programa insira um dos argumentos: \"--add\", \"--list\"" + EOL+EOL +
            "--add: Salva uma anotação. Para usá-lo escreva:" + EOL +
            "node dev-notes.js --add \"Conteúdo da anotação\"" + EOL+EOL +
            "--list: Exibe todas as suas anotações. Para usá-lo escreva:" + EOL +
            "node dev-notes.js --list"
        );
        //exibe instruções
        break;
}
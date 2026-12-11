import { EOL } from "node:os";  //quebra de linha em diferentes sistemas

import { add, list, searchSection } from "./argument-functions.js";

const command = process.argv[2]; //argumentos

switch(command){
    case "--add":
        add();
        break;
    case "--list":
        list();        
        break;
    case "--search-section":
        searchSection();
        break;
    default:
        console.log(
            "O DevNotes é uma apliacação de registro de anotações em linha de comando." + EOL+EOL +
            "Para utilizar este programa insira um dos argumentos:" + EOL +
            "\"--add\", \"--list\" ou \"--serch-section\"" + EOL+EOL +
            "--add: Salva uma anotação. Para usá-lo escreva:" + EOL +
            "node dev-notes.js --add \"Conteúdo da anotação\"" + EOL+EOL +
            "--list: Exibe todas as suas anotações. Para usá-lo escreva:" + EOL +
            "node dev-notes.js --list" + EOL+EOL +
            "--search-section: Exibe as anotações que incluem o trecho buscado. Para usá-lo escreva:" + EOL +
            "node dev-notes.js --search-section \"trecho buscado\""
        );
        //exibe instruções
        break;
}
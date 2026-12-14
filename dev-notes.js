import { add, searchSection, exibInstructions, list, exportJSON } from "./argument-functions.js";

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
    case "--export":
        exportJSON();
        break;
    default:
        exibInstructions();
        break;
}
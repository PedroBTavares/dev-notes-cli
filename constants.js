import path from "node:path";   //trabalha com caminhos


const pathNotes = path.join(import.meta.dirname, "notes.txt"); 
export {pathNotes};
//caminho do arquivo com as anotações

const pathInstructions = path.join(import.meta.dirname, "instructions.txt");
export {pathInstructions};
//caminho do arquivo com as instruções do programa

const author = process.env.USERNAME;
export {author};
//usuário que escreveu a anotação

const dateLength = 22;
export {dateLength};
//Número de carateres que a data ocupa na anotação
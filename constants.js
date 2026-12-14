import path from "node:path";   //trabalha com caminhos
import { homedir } from "node:os";


const pathNotes = path.join(import.meta.dirname, "notes.txt"); 
export {pathNotes};
//caminho do arquivo com as anotações

const pathInstructions = path.join(import.meta.dirname, "instructions.txt");
export {pathInstructions};
//caminho do arquivo com as instruções do programa

const author = process.env.USERNAME;
export {author};
//usuário que escreveu a anotação

const dateTimeLength = 22;
export {dateTimeLength};
//número de carateres que a data ocupa na anotação

const pathDownloads = path.join(homedir(), "Downloads");
export {pathDownloads};
//caminho da pasta de downloads do usuário
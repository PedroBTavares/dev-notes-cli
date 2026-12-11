import path from "node:path";   //trabalha com caminhos


const pathNotes = path.join(import.meta.dirname, "notes.txt"); 
export {pathNotes};
//caminho do arquivo de texto

const author = process.env.USERNAME;
export {author};
//usuário que escreveu a nota


const constants = {pathNotes, author}
export default constants;
import fs from "node:fs";

import { pathNotes } from "./constants.js";

export function getNotes(){    //pega e separa as anotações
    const fileNotes = fs.readFileSync(pathNotes, "utf-8");
    return fileNotes.split(/\r?\n/);
}
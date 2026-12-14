# DevNotes CLI 

O DevNotes se trata de uma aplicação em linha de comando.

Seu objetivo é auxiliar no registro de anotações.

O programa permite o usuário **salvar**, **listar** e **buscar** anotações, entre outras funcionalidades.

## Como usar

Para utilizar este programa insira um dos argumentos:

**--add**, **--list**, **--search-section** ou **--export**

---

- **--add**: Salva uma anotação. Para usá-lo, escreva:
    
    `node dev-notes.js --add "Conteúdo da anotação"`
---
- **--list**: Exibe todas as suas anotações. Para usá-lo, escreva:

    `node dev-notes.js --list`
---
- **--search-section**: Exibe as anotações que incluem o trecho buscado. Para usá-lo, escreva:

    `node dev-notes.js --search-section "trecho buscado"`
---
- **--export**: Exporta as anotações para um arquivo JSON.

    Para salvar o arquivo no caminho padrão (pasta de downloads), escreva:

    `node dev-notes.js --export`
    
    Para salvar o arquivo em um caminho personalizado, escreva:

    `node dev-notes.js --export "coloque/o caminho/desejado/aqui"`
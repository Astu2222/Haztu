const cards = [

    
    {
      id: 1,
      name: "Prompt-Sync",
      description: "Se instala con:",
      code: {
        lang: "bash",
        content: "npm install prompt-sync",
      },
      usageDescription: "Y se usa así:",
      usageCode: {
        lang: "js",
        content: `const prompt = require("prompt-sync")();

const nombre = prompt("¿Cómo te llamás? ");
console.log("Hola " + nombre + "!");`,
      },
    },


    {
      id: 2,
      name: "Readline",
      description: "Ejemplo usando readline integrado en Node.js:",
      code: {
        lang: "js",
        content: `const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

rl.question("¿Cómo te llamás? ", (nombre) => {
  console.log("Hola " + nombre + "!");
  rl.close();
});`,
      },
    },



    {
      id: 3,
      name: "Prompt-Sync",
      description: "Se instala con:",
      code: {
        lang: "bash",
        content: "npm install prompt-sync",
      },
      usageDescription: "Y se usa así:",
      usageCode: {
        lang: "js",
        content: `const prompt = require("prompt-sync")();

const nombre = prompt("¿Cómo te llamás? ");
console.log("Hola " + nombre + "!");`,
      },
    },









  ];

export default cards
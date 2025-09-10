const readline = require('readline').createInterface({
    input: process.stdin,
    output: process.stdout
});

readline.question('Ingresa una frase: ', (frase) => {
    // Obtener los primeros 6 caracteres
    let primeros6Caracteres = frase.substring(0, 6);
    
    console.log('Primeros 6 caracteres:', primeros6Caracteres);
    readline.close();
});
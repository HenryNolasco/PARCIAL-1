const readline = require('readline').createInterface({
    input: process.stdin,
    output: process.stdout
});

readline.question('Ingresa un texto: ', (texto) => {
    // Reemplazar vocales con símbolos
    let textoModificado = texto
        .replace(/a/gi, '@')
        .replace(/e/gi, '#')
        .replace(/i/gi, '$')
        .replace(/o/gi, '%')
        .replace(/u/gi, '&');
    
    console.log('Texto modificado:', textoModificado);
    readline.close();
});
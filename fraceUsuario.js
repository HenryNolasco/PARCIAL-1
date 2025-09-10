const readline = require('readline').createInterface({
    input: process.stdin,
    output: process.stdout
});

readline.question('Ingresa una frase que contenga la palabra "usuario": ', (frase) => {
    // Buscar la posición de la palabra "usuario"
    let posicion = frase.toLowerCase().indexOf('usuario');
    
    if (posicion !== -1) {
        console.log(`La palabra "usuario" aparece en la posición: ${posicion}`);
    } else {
        console.log('La palabra "usuario" no fue encontrada en la frase');
    }
    
    readline.close();
});
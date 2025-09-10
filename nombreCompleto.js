const readline = require('readline').createInterface({
    input: process.stdin,
    output: process.stdout
});

readline.question('Ingresa tu nombre completo: ', (nombreCompleto) => {
    // Eliminar espacios y convertir a minúsculas
    let nombreSinEspacios = nombreCompleto.replace(/\s/g, '').toLowerCase();
    
    // Tomar los primeros 5 caracteres
    let primeros5Caracteres = nombreSinEspacios.substring(0, 5);
    
    // Crear el correo electrónico
    let correo = primeros5Caracteres + '@gmail.com';
    
    console.log('Correo electrónico generado:', correo);
    readline.close();
});
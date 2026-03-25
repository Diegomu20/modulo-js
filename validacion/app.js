const validacion = require('./validaciones');

const usuario1 = {
    nombre: "Diego",
    correo: "dim@456.com",
    pass: "123456"
};

const usuario2 = {
    nombre: "Al",
    correo: "al45",
    pass: "123"
};


console.log("Usuario 1:", validacion.validarusuario(usuario1));
console.log("Usuario 2:", validacion.validarusuario(usuario2)); 
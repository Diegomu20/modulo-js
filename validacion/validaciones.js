function validarcorreo(correo){
    return correo.includes("@") &&
    correo.includes(".")
};

function validarpass(pass){
    return pass.length >= 6;
};

function validarusuario(usuario){
    if(!usuario.nombre || usuario.nombre.length <3){
        return "Nombre Invalido";
    }

    if(!validarcorreo(usuario.correo)){
        return "Correo Invalido";
    }

    if(!validarpass(usuario.pass)){
        return "contraseña muy corta";
    }

   return "Usuario Valido"

   
};

module.exports = {
    validarcorreo,
    validarpass,
    validarusuario
};






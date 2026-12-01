const User = require('./../models/User')

const registrar = async(peticion, respuesta) => {
    try{
        const nombre = peticion.body.nombre
        const cedula = peticion.body.cedula
        const contraseña = peticion.body.contraseña

        let user = new User({
            nombre: nombre,
            cedula: cedula,
            contraseña: contraseña
        })

        await user.save()

        return respuesta.status(201).json({
            msg: 'El usuario fue creado exitosamente!!'
        })

    } catch(error) {
        return respuesta.status(500).json({
            msg: `Error al registrar usuario ${ error.message }`
        })
    }
}

const login = async(ProcessingInstruction, respuesta) => {
    try{

    } catch(error) {
        return respuesta.status(500).json({
            msg: `Error al iniciar sesion ${ error.message }`
        })
    }
}

module.exports = {
    registrar,
    login
}
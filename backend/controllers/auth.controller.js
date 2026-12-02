const User = require('./../models/User')

const registrar = async(peticion, respuesta) => {
    try{
        // const nombre = peticion.body.nombre
        // const cedula = peticion.body.cedula
        // const contraseña = peticion.body.contraseña

        const { nombre, correo, cedula, contraseña} = peticion.body

        let user = await User.findOne({correo: correo })

        if(user) return respuesta.status(400).json({
            msg: 'Oye, el usuario ya existe en la base de datos'
        })

        user = new User({
            nombre,
            correo,
            cedula,
            contraseña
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

const login = async(peticion, respuesta) => {
    try{
        const {  correo, contraseña } =peticion.body

        let user = await User.findOne({ correo: correo })

        if(!user) return respuesta.status(404).json({
            msg: 'Oye! el usuario no fue encontrado'
        })

        if(user.contraseña !== contraseña){
            return respuesta.status(400).json({
                msg: 'LA CONTRASEÑA NO COINCIDE'
            })
        }

        return respuesta.status(200).json({
            msg: 'inicio de sesion fue exitoso.'
        })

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
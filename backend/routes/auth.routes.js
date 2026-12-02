const express = require('express')
const router = express.Router()
const { validacionRegistrar, validacionLogin }=require('./../validators/auth.validator')
const validator = require('./../middlewares/validar.middlerware')

//sistanxis de destructuracion
const { registrar, login } = require('./../controllers/auth.controller')

router.post('/registrar', validacionRegistrar, validador, registrar)
router.post('/login', validacionLogin, validador, login)

module.exports = router
const express = require('express')
const app = express()
const dotenv = require('dotenv')
const cors = require('cors')
require('dotenv').config()

//configuracion del dotenv
// dotenv.config()
// const dbConnection = require('./config/db')


const PORT = process.env.PORT || 3000;

// Middlewares para JSON y CORS
app.use(cors());
app.use(express.json());

// Ruta de prueba
app.get('/', (req, res) => {
    res.json({ ok: true, mensaje: 'API Repuestos Eléctricos funcionando' });
});

app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
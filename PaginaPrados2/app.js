const express = require('express');
const morgan = require('morgan');
const cors = require('cors'); // 1. Importar el paquete
const config = require('./config');

const arrendatario = require('./modulos/arrendatario/rutas');
const usuarios = require('./modulos/usuarios/rutas');
const propietario = require('./modulos/propietario/rutas');
const funcionarios = require('./modulos/funcionarios/rutas');
const muro = require('./modulos/muro/rutas');

const error = require('./red/errors');

const app = express();

// --- Middleware ---

// 2. Configurar CORS (Debe ir ANTES de las rutas)
app.use(cors({
    origin: 'http://localhost:3000', // El puerto donde corre tu Next.js
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(morgan('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Configuración  
app.set('port', config.app.port || 3001); // Usando tu objeto config

// Rutas
app.use('/api/arrendatario', arrendatario);
app.use('/api/usuarios', usuarios);
app.use('/api/propietario', propietario);
app.use('/api/funcionarios', funcionarios);
app.use('/api/muro', muro);

// Middleware de errores (Siempre al final)
app.use(error);

module.exports = app;
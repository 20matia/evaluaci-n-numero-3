
const express = require('express');
const router = express.Router();
const usuarioController = require('../controllers/usuarioController');
const proyectoController = require('../controllers/proyectoController');

// Rutas para Usuario
router.post('/usuarios', usuarioController.crearUsuario);
router.get('/usuarios', usuarioController.obtenerUsuarios);

// Rutas para Proyecto
router.post('/proyectos', proyectoController.crearProyecto);
router.get('/proyectos', proyectoController.obtenerProyectos);

module.exports = router;

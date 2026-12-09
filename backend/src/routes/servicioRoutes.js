const express = require('express');
const router = express.Router();
const servicioController = require('../controller/servicioController');
const verificarToken = require('../middlewares/authMiddlewares');

router.get('/:id_moto', verificarToken, servicioController.obtenerServiciosPorMoto);
router.post('/', verificarToken, servicioController.crearServicio);
router.put('/:id', verificarToken, servicioController.actualizarServicio);
router.delete('/:id', verificarToken, servicioController.eliminarServicio);

module.exports = router;
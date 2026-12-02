const express = require('express');
const router = express.Router();
const motoController = require('../controller/motoController');

router.get('/', motoController.obtenerResumenMotocicletas);

module.exports = router;
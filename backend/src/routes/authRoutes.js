const express = require('express');
const router = express.Router();
const authController = require('../controller/authController');

router.post('/registro', authController.registrarUsuario);
router.post('/login', authController.loginUsuario);

module.exports = router;
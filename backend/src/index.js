const express = require('express');
const cors = require('cors');
require('dotenv').config();

const db = require('./config/db');
const authRoutes = require('./routes/authRoutes');
const motoRoutes = require('./routes/motoRoutes');
const servicioRoutes = require('./routes/servicioRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Ruta rápida para probar la conexión a MySQL
app.get('/api/test-db', async (req, res) => {
  try {
    const [rows] = await db.query('SELECT 1 + 1 AS resultado');
    res.json({ conectado: true, mensaje: 'Conexión exitosa a MySQL', prueba: rows[0] });
  } catch (error) {
    console.error('Error de conexión a MySQL:', error.message);
    res.status(500).json({ conectado: false, error: error.message });
  }
});

app.use('/api/auth', authRoutes);
app.use('/api/motos', motoRoutes);
app.use('/api/servicios', servicioRoutes);

app.listen(PORT, () => {
  console.log(`Servidor MotoTrack corriendo en http://localhost:${PORT}`);
});
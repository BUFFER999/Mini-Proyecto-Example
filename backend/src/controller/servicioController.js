const db = require('../config/db');

exports.obtenerServiciosPorMoto = async (req, res) => {
  const { id_moto } = req.params;

  try {
    const [rows] = await db.query(
      'SELECT * FROM servicios_tecnicos WHERE id_moto = ? ORDER BY fecha_servicio DESC',
      [id_moto]
    );
    res.json(rows);
  } catch (error) {
    console.error('Error al obtener servicios:', error);
    res.status(500).json({ mensaje: 'Error al consultar el historial de servicios' });
  }
};

exports.crearServicio = async (req, res) => {
  const {
    id_moto,
    tipo_servicio,
    descripcion,
    kilometraje_realizado,
    proximo_kilometraje,
    costo,
    fecha_servicio
  } = req.body;

  try {
    const [result] = await db.query(
      `INSERT INTO servicios_tecnicos 
      (id_moto, tipo_servicio, descripcion, kilometraje_realizado, proximo_kilometraje, costo, fecha_servicio) 
      VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [id_moto, tipo_servicio, descripcion, kilometraje_realizado, proximo_kilometraje, costo, fecha_servicio]
    );

    await db.query(
      'UPDATE motocicletas SET kilometraje_actual = GREATEST(kilometraje_actual, ?) WHERE id = ?',
      [kilometraje_realizado, id_moto]
    );

    res.status(201).json({
      mensaje: 'Servicio técnico registrado correctamente',
      id: result.insertId
    });
  } catch (error) {
    console.error('Error al registrar servicio:', error);
    res.status(500).json({ mensaje: 'Error al guardar el servicio técnico' });
  }
};
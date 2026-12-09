const db = require('../config/db');

// 1. MÉTODO GET: Consultar historial de servicios de una moto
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

// 2. MÉTODO POST: Crear un nuevo servicio técnico y actualizar kilometraje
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

// 3. MÉTODO PUT: Actualizar un servicio técnico existente por su ID
exports.actualizarServicio = async (req, res) => {
  const { id } = req.params;
  const {
    tipo_servicio,
    descripcion,
    kilometraje_realizado,
    proximo_kilometraje,
    costo,
    fecha_servicio
  } = req.body;

  try {
    const [result] = await db.query(
      `UPDATE servicios_tecnicos 
       SET tipo_servicio = ?, descripcion = ?, kilometraje_realizado = ?, 
           proximo_kilometraje = ?, costo = ?, fecha_servicio = ? 
       WHERE id = ?`,
      [tipo_servicio, descripcion, kilometraje_realizado, proximo_kilometraje, costo, fecha_servicio, id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ mensaje: 'Servicio no encontrado' });
    }

    res.json({ mensaje: 'Servicio técnico actualizado correctamente' });
  } catch (error) {
    console.error('Error al actualizar servicio:', error);
    res.status(500).json({ mensaje: 'Error al actualizar el servicio técnico' });
  }
};

// 4. MÉTODO DELETE: Eliminar un servicio técnico por su ID
exports.eliminarServicio = async (req, res) => {
  const { id } = req.params;

  try {
    const [result] = await db.query('DELETE FROM servicios_tecnicos WHERE id = ?', [id]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ mensaje: 'Servicio no encontrado' });
    }

    res.json({ mensaje: 'Servicio técnico eliminado correctamente' });
  } catch (error) {
    console.error('Error al eliminar servicio:', error);
    res.status(500).json({ mensaje: 'Error al eliminar el servicio técnico' });
  }
};
const db = require('../config/db');


exports.obtenerResumenMotocicletas = async (req, res) => {
  try {
    const query = `
      SELECT
        m.id,
        m.placa,
        m.marca,
        m.modelo,
        m.color,
        m.kilometraje_actual,
        DATEDIFF(m.fecha_vencimiento_soat, CURDATE()) AS dias_restantes_soat,
        m.fecha_vencimiento_soat,
        DATEDIFF(m.fecha_vencimiento_tecnomecanica, CURDATE()) AS dias_restantes_tecno,
        m.fecha_vencimiento_tecnomecanica
      FROM motocicletas m
      ORDER BY m.id ASC
    `;


    const [rows] = await db.query(query);
    res.json(rows);
  } catch (error) {
    console.error('Error al obtener motocicletas:', error);
    res.status(500).json({ mensaje: 'Error al consultar las motocicletas' });
  }
};

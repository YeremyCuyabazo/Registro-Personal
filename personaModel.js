const db = require("../config/db");

const PersonaModel = {
  async obtenerTodas() {
    const [rows] = await db.query("SELECT * FROM personas ORDER BY codigo ASC");
    return rows;
  },

  async crear(data) {
    const sql = `
      INSERT INTO personas
      (nombre, edad, ciudad, telefono, sexo, email, fechanac, salario, profesion)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;
    const params = [
      data.nombre,
      data.edad !== "" && data.edad !== undefined ? Number(data.edad) : null,
      data.ciudad || null,
      data.telefono || null,
      data.sexo || null,
      data.email || null,
      data.fechanac || null,
      data.salario !== "" && data.salario !== undefined ? Number(data.salario) : null,
      data.profesion || null
    ];
    const [result] = await db.query(sql, params);
    return { codigo: result.insertId, ...data };
  }
};

module.exports = PersonaModel;

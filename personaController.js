const PersonaModel = require("../models/personaModel");

const PersonaController = {
  async listar(req, res) {
    try {
      const personas = await PersonaModel.obtenerTodas();
      res.json(personas);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  async guardar(req, res) {
    try {
      if (!req.body.nombre || !req.body.nombre.trim()) {
        return res.status(400).json({ error: "El nombre es obligatorio" });
      }
      const creada = await PersonaModel.crear(req.body);
      res.status(201).json(creada);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }
};

module.exports = PersonaController;

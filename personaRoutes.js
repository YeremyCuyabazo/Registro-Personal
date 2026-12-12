const express = require("express");
const router = express.Router();
const PersonaController = require("../controllers/personaController");

router.get("/personas", PersonaController.listar);
router.post("/personas", PersonaController.guardar);

module.exports = router;

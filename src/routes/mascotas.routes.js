const express = require("express");
const {obtenerMascotas, obtenerMascotaPorId, crearMascota, actualizarMascota, eliminarMascota} = require("../controllers/mascotas.controllers");

const router = express.Router();

router.get("/mascotas", obtenerMascotas);
router.get("/mascotas/:id", obtenerMascotaPorId);
router.post("/mascotas", crearMascota);
router.put("/mascotas/:id", actualizarMascota);
router.delete("/mascotas/:id", eliminarMascota);

module.exports = router;
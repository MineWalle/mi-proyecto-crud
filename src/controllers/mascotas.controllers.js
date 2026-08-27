let mascotas = [
    {
        id: 1,
        nombre: "Firulais",
        especie: "Perro",
        edad: 3,
        adoptado: false
    },
    {
        id: 2,
        nombre: "Michi",
        especie: "Gato",
        edad: 2,
        adoptado: true
    }
];

// GET - Obtener todas las mascotas
const obtenerMascotas = (req, res) => {
    res.json(mascotas);
};

// GET - Obtener una mascota por ID
const obtenerMascotaPorId = (req, res) => {
    const id = parseInt(req.params.id);

    const mascota = mascotas.find(m => m.id === id);

    if (!mascota) {
        return res.status(404).json({
            mensaje: "Mascota no encontrada"
        });
    }

    res.json(mascota);
};

// POST - Crear una mascota
const crearMascota = (req, res) => {
    const nuevaMascota = {
        id: mascotas.length > 0 ? mascotas[mascotas.length - 1].id + 1 : 1,
        nombre: req.body.nombre,
        especie: req.body.especie,
        edad: req.body.edad,
        adoptado: req.body.adoptado ?? false
    };

    mascotas.push(nuevaMascota);

    res.status(201).json(nuevaMascota);
};

// PUT - Actualizar una mascota
const actualizarMascota = (req, res) => {
    const id = parseInt(req.params.id);

    const indice = mascotas.findIndex(m => m.id === id);

    if (indice === -1) {
        return res.status(404).json({
            mensaje: "Mascota no encontrada"
        });
    }

    mascotas[indice] = {
        id: id,
        nombre: req.body.nombre,
        especie: req.body.especie,
        edad: req.body.edad,
        adoptado: req.body.adoptado
    };

    res.json(mascotas[indice]);
};

// DELETE - Eliminar una mascota
const eliminarMascota = (req, res) => {
    const id = parseInt(req.params.id);

    const indice = mascotas.findIndex(m => m.id === id);

    if (indice === -1) {
        return res.status(404).json({
            mensaje: "Mascota no encontrada"
        });
    }

    const mascotaEliminada = mascotas.splice(indice, 1);

    res.json({
        mensaje: "Mascota eliminada correctamente",
        mascota: mascotaEliminada[0]
    });
};

module.exports = {
    obtenerMascotas,
    obtenerMascotaPorId,
    crearMascota,
    actualizarMascota,
    eliminarMascota
};
const express = require('express');
const app = express();
const PORT = 3000;

// Middleware para poder recibir JSON en el body
app.use(express.json());

// Arreglo en memoria (base de datos temporal)
let juegos = [
    {
        id: 1,
        titulo: "The Legend of Zelda: Breath of the Wild",
        plataforma: "Nintendo Switch"
    },
    {
        id: 2,
        titulo: "God of War: Ragnarök",
        plataforma: "PlayStation 5"
    },
    {
        id: 3,
        titulo: "Super Mario Odyssey",
        plataforma: "Nintendo Switch"
    }
];

// Variable para generar IDs automáticamente
let nextId = 4;

// ====================== ENDPOINTS ======================

// GET /juegos - Obtener todos los juegos
app.get('/juegos', (req, res) => {
    res.json(juegos);
});

// POST /juegos - Crear un nuevo juego
app.post('/juegos', (req, res) => {
    const { titulo, plataforma } = req.body;

    // Validación básica
    if (!titulo || !plataforma) {
        return res.status(400).json({
            error: "Los campos 'titulo' y 'plataforma' son obligatorios"
        });
    }

    const nuevoJuego = {
        id: nextId++,
        titulo: titulo.trim(),
        plataforma: plataforma.trim()
    };

    juegos.push(nuevoJuego);

    res.status(201).json(nuevoJuego);
});

// GET /juegos/:id - Obtener un juego por ID
app.get('/juegos/:id', (req, res) => {
    const id = parseInt(req.params.id);
    
    const juego = juegos.find(j => j.id === id);

    if (!juego) {
        return res.status(404).json({
            error: "Juego no encontrado"
        });
    }

    res.json(juego);
});

// DELETE /juegos/:id - Eliminar un juego por ID
app.delete('/juegos/:id', (req, res) => {
    const id = parseInt(req.params.id);
    
    const index = juegos.findIndex(j => j.id === id);

    if (index === -1) {
        return res.status(404).json({
            error: "Juego no encontrado"
        });
    }

    const juegoEliminado = juegos.splice(index, 1)[0];

    res.json({
        mensaje: "Juego eliminado correctamente",
        juego: juegoEliminado
    });
});

// Iniciar servidor
app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
    console.log(`Catálogo de Videojuegos listo!`);
});
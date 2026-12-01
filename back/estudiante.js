const express = require("express");
const router = express.Router();
const db = require("./BASEDEDATOS/conexionBaseDeDatos");

router.get("/", (req, res) => {
    const sql = `
        SELECT
            id_estudiante,
            nombre_estudiante,
            codigo_estudiante,
            programa_estudiante,
            facultad_estudiante,
            semestre_estudiante,
            puntos_acumulados
        FROM estudiante
    `;

    db.query(sql, (err, results) => {
        if (err) return res.status(500).json(err);
        res.json(results);
    });
});

router.post("/", (req, res) => {
    const { nombre_estudiante, codigo_estudiante, programa_estudiante, facultad_estudiante, correo_estudiante, tipo_participacion } = req.body;

    const query = `
        INSERT INTO estudiante 
        (nombre_estudiante, codigo_estudiante, programa_estudiante, facultad_estudiante, correo_estudiante, tipo_participacion)
        VALUES (?, ?, ?, ?, ?, ?)
    `;

    db.query(query, [nombre_estudiante, codigo_estudiante, programa_estudiante, facultad_estudiante, correo_estudiante, tipo_participacion],
        (err) => {
            if (err) return res.status(500).json(err);
            res.json({ mensaje: "Estudiante creado" });
        });
});

// Buscar estudiante por código para el formulario de redención

router.get("/buscar/:codigo", (req, res) => {
    const { codigo } = req.params;
    const query = `
        SELECT
            id_estudiante,
            nombre_estudiante,
            codigo_estudiante,
            programa_estudiante,
            facultad_estudiante,
            semestre_estudiante,
            puntos_acumulados
        FROM estudiante
        WHERE codigo_estudiante = ?
    `;

    db.query(query, [codigo], (err, results) => {
        if (err) return res.status(500).json({ error: "Error de base de datos" });
        
        if (results.length === 0) {
            return res.status(404).json({ mensaje: "Estudiante no encontrado" });
        }
        
        res.json(results[0]); 
    });
});

module.exports = router;
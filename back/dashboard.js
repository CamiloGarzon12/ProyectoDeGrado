const express = require("express");
const router = express.Router();

const db = require("./BASEDEDATOS/conexionBaseDeDatos");


//RESUMEN GENERAL
router.get("/resumen", (request, response) => {

    const sql = `
        SELECT
            (SELECT COUNT(*) FROM actividad) AS total_actividades,

            (SELECT COUNT(DISTINCT id_estudiante) FROM participacion) AS total_participantes,

            (SELECT COUNT(*) FROM participacion) AS total_participaciones,

            (
                SELECT IFNULL(SUM(puntos_obtenidos), 0)
                FROM historial
                WHERE tipo_accion = 'ASIGNACION'
            ) AS total_puntos
    `;

    db.query(sql, (error, results) => {

        if (error) {
            return response.status(500).json(error);
        }

        response.json(results[0]);
    });
});


//TOP ESTUDIANTES
router.get("/top-estudiantes", (request, response) => {

    const sql = `
        SELECT
            id_estudiante,
            nombre_estudiante,
            programa_estudiante,
            puntos_acumulados

        FROM estudiante

        ORDER BY puntos_acumulados DESC

        LIMIT 5
    `;

    db.query(sql, (error, results) => {

        if (error) {
            return response.status(500).json(error);
        }

        response.json(results);
    });
});



//AREA MAS ACTIVA
router.get("/area-mas-activa", (request, response) => {

    const sql = `
        SELECT
            ar.id_area,
            ar.nombre_area,

            COUNT(p.id_participacion) AS total_participaciones

        FROM area ar

        LEFT JOIN actividad a
            ON ar.id_area = a.id_area

        LEFT JOIN participacion p
            ON a.id_actividad = p.id_actividad

        GROUP BY ar.id_area

        ORDER BY total_participaciones DESC

        LIMIT 1
    `;

    db.query(sql, (error, results) => {

        if (error) {
            return response.status(500).json(error);
        }

        response.json(results[0]);
    });
});


   //PRODUCTOS MAS REDIMIDOS
router.get("/productos-mas-redimidos", (req, res) => {

    const query = `
        SELECT 
            r.nombre_producto_redimido AS nombre_producto, 
            r.imagen_producto_redimido AS imagen_producto,
            COUNT(r.id_redencion) AS total_redenciones

        FROM redencion r

        GROUP BY r.nombre_producto_redimido,
            r.imagen_producto_redimido
            
        ORDER BY total_redenciones DESC
        LIMIT 2
    `;

    db.query(query, (err, results) => {

        if (err) {
            return res.status(500).json(err);
        }

        res.json(results);

    });

});

   //ULTIMA ACTIVIDAD
router.get("/ultima-actividad", (request, response) => {

    const sql = `
        SELECT
            a.id_actividad,
            a.nombre_actividad,
            a.fecha_actividad,
            a.localizacion_actividad,

            ar.nombre_area

        FROM actividad a

        JOIN area ar
            ON a.id_area = ar.id_area

        ORDER BY a.id_actividad DESC

        LIMIT 1
    `;

    db.query(sql, (error, results) => {

        if (error) {
            return response.status(500).json(error);
        }

        response.json(results[0]);
    });
});


module.exports = router;
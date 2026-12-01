const express = require("express");
const router = express.Router();
const db = require("./BASEDEDATOS/conexionBaseDeDatos");

// Obtener todo el historial (para llenar la tabla de la derecha)
router.get("/", (req, res) => {
    const query = `
        SELECT
            h.id_historial,
            h.fecha_historial,
            h.puntos_obtenidos,
            h.descripcion_accion,
            h.tipo_accion,
            h.id_estudiante,
            h.id_criterio,
            h.id_participacion,
            e.nombre_estudiante
        FROM historial h
        JOIN estudiante e ON h.id_estudiante = e.id_estudiante
        ORDER BY h.fecha_historial DESC
    `;
    db.query(query, (err, results) => {
        if (err) return res.status(500).json(err);
        res.json(results);
    });
});


router.post("/", (request, response) => {
    const { id_estudiante, id_criterio, id_participacion, puntos_obtenidos, descripcion_accion } = request.body;

    // VALIDAR DATOS (mismas reglas que el frontend)

    if (!id_estudiante) {
        return response.status(400).json({
            mensaje: "Debe indicar el estudiante"
        });
    }

    if (
        puntos_obtenidos === null ||
        puntos_obtenidos === undefined ||
        puntos_obtenidos === "" ||
        isNaN(Number(puntos_obtenidos))
    ) {
        return response.status(400).json({
            mensaje: "Los puntos deben ser un número"
        });
    }

    if (!descripcion_accion || !descripcion_accion.trim()) {
        return response.status(400).json({
            mensaje: "Debe indicar la descripción de la acción"
        });
    }

    const fecha = new Date().toISOString().split('T')[0]; 

    const queryHistorial = `
        INSERT INTO historial
        (fecha_historial, puntos_obtenidos, descripcion_accion, tipo_accion, id_estudiante, id_criterio, id_participacion)
        VALUES (?, ?, ?, 'ASIGNACION', ?, ?, ?)`;

    db.query(queryHistorial, [fecha, puntos_obtenidos, descripcion_accion, id_estudiante, id_criterio, id_participacion], (error) => {
        if(error){
            return response.status(500).json(error);
        }

        response.json({
            mensaje: "Historial registrado correctamente"
        });
    });

});


// ÚLTIMAS NOTIFICACIONES
router.get("/notificaciones", (req, response) => {

    const query = `
        SELECT 
            h.id_historial,
            h.fecha_historial,
            h.puntos_obtenidos,
            h.descripcion_accion,
            h.tipo_accion,
            e.nombre_estudiante,
            a.nombre_actividad

        FROM historial h
        JOIN estudiante e ON h.id_estudiante = e.id_estudiante
        LEFT JOIN participacion p ON h.id_participacion = p.id_participacion
        LEFT JOIN actividad a ON p.id_actividad = a.id_actividad

        WHERE h.tipo_accion IN ('ASIGNACION', 'REDENCION')
        ORDER BY h.id_historial DESC
       
        LIMIT 10
    `;

    const queryCambios = `
        SELECT 
            hc.id_cambio,
            hc.tipo_cambio,
            hc.descripcion_cambio,
            hc.motivo_cambio,
            hc.fecha_cambio,
            hc.id_estudiante,
            hc.id_actividad,
            hc.id_participacion,
            hc.id_criterio,
            hc.id_producto,

            e.nombre_estudiante,
            a.nombre_actividad,
            c.nombre AS nombre_criterio,
            pr.nombre_producto
        
        FROM historial_cambios hc
        LEFT JOIN estudiante e ON hc.id_estudiante = e.id_estudiante
        LEFT JOIN actividad a ON hc.id_actividad = a.id_actividad
        LEFT JOIN criterioPuntuacion c ON hc.id_criterio = c.id_criterio
        LEFT JOIN producto pr ON hc.id_producto = pr.id_producto

        ORDER BY hc.id_cambio DESC
        LIMIT 10
            
    `;

    db.query(query, (error, historial) => {

        if (error) {
            return response.status(500).json(error);
        }

        db.query(queryCambios, (error, cambios) => {
            if(error){
                return response.status(500).json(error);
            }

            response.json({
                historial,
                cambios
            });
        });
    });
});

//EXPORTAR EXCEL NOTIFICACIONES
router.get("/reporte", (req, response) => {

    const query = `
        SELECT
            h.id_historial,
            h.fecha_historial,
            h.puntos_obtenidos,
            h.descripcion_accion,
            h.tipo_accion,
            e.nombre_estudiante,

            CASE
                WHEN h.tipo_accion = 'REDENCION'
                    THEN 'VIGENTE'

                WHEN h.tipo_accion = 'ASIGNACION'
                    AND h.id_participacion IS NULL
                    THEN 'ELIMINADA'

                WHEN h.tipo_accion = 'ASIGNACION'
                    AND EXISTS (
                        SELECT 1
                        FROM historial_cambios hc
                        WHERE hc.id_participacion = h.id_participacion
                        AND hc.tipo_cambio IN (
                            'EDICION PARTICIPACION',
                            'ELIMINACION PARTICIPACION'
                        )
                    )
                    THEN 'MODIFICADA'

                ELSE 'VIGENTE'
            END AS estado

        FROM historial h
        JOIN estudiante e ON h.id_estudiante = e.id_estudiante
        WHERE h.tipo_accion IN ('ASIGNACION', 'REDENCION')
        ORDER BY h.id_historial DESC
    `;

    const queryCambios = `
        SELECT 
            hc.id_cambio,
            hc.tipo_cambio,
            hc.descripcion_cambio,
            hc.motivo_cambio,
            hc.fecha_cambio,
            
            hc.id_estudiante,
            hc.id_actividad,
            hc.id_participacion,
            hc.id_criterio,
            hc.id_producto,
            
            e.nombre_estudiante,
            a.nombre_actividad,
            c.nombre AS nombre_criterio,
            pr.nombre_producto
        
        FROM historial_cambios hc
        LEFT JOIN estudiante e ON hc.id_estudiante = e.id_estudiante
        LEFT JOIN actividad a ON hc.id_actividad = a.id_actividad
        LEFT JOIN criterioPuntuacion c ON hc.id_criterio = c.id_criterio
        LEFT JOIN producto pr ON hc.id_producto = pr.id_producto

        ORDER BY hc.id_cambio DESC
    `;

    db.query(query, (error, historial) => {

        if (error) {
            return response.status(500).json(error);
        }

        db.query(queryCambios, (error, cambios) => {
            if(error){
                return response.status(500).json(error);
            }

            response.json({
                historial,
                cambios
            });
        });

    });

});
module.exports = router;
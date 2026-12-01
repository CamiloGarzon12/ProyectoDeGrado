const express = require("express");
const router = express.Router();
const db = require("./BASEDEDATOS/conexionBaseDeDatos");

// CONSULTA COMO PROMESA (para poder validar antes de continuar)
const consultar = (sql, parametros = []) =>
    new Promise((resolver, rechazar) => {
        db.query(sql, parametros, (error, resultados) => {
            if (error) {
                rechazar(error);
            } else {
                resolver(resultados);
            }
        });
    });

// VALIDACIONES DE CAMPOS (mismas reglas que el frontend)
const validarCamposCriterio = (nombre, descripcion, puntos) => {

    if (!nombre || !nombre.trim()) {
        return "El nombre es obligatorio";
    }

    if (nombre.length < 3) {
        return "Mínimo 3 caracteres";
    }

    if (nombre.length > 80) {
        return "Máximo 80 caracteres";
    }

    if (!descripcion || !descripcion.trim()) {
        return "La descripción es obligatoria";
    }

    if (descripcion.length > 300) {
        return "Máximo 300 caracteres";
    }

    if (isNaN(Number(puntos)) || Number(puntos) <= 0) {
        return "Los puntos deben ser mayores a 0";
    }

    return null;
};

// GET -- OBTENER LOS CRITERIOS
router.get("/", (request, response) => {
    const sql = `
        SELECT
            cp.id_criterio,
            cp.nombre,
            cp.descripcion,
            cp.puntos,
            EXISTS (
                SELECT 1
                FROM historial h
                WHERE h.id_criterio = cp.id_criterio
            ) AS bloquearPuntos
        FROM criterioPuntuacion cp
        `; 
    
    db.query(sql, (error, results) => {
        if (error) {
            console.error("Error en MySQL:", error);
            return response.status(500).json({ error: error.message });
        }
        console.log("Datos enviados al frontend:", results); 
        response.json(results);
    });
});

// POST -- CREAR UN CRITERIO
router.post("/", async (request, response) => {
    const { nombre, descripcion, puntos } = request.body;

    // VALIDAR CAMPOS (mismas reglas que el frontend)
    const errorCampos = validarCamposCriterio(nombre, descripcion, puntos);

    if (errorCampos) {
        return response.status(400).json({ mensaje: errorCampos });
    }

    // VALIDAR QUE NO EXISTA UN CRITERIO IGUAL
    try {
        const sqlDuplicado = `
            SELECT COUNT(*) AS total
            FROM criterioPuntuacion
            WHERE LOWER(TRIM(nombre)) = LOWER(TRIM(?))
              AND LOWER(TRIM(COALESCE(descripcion, ''))) = LOWER(TRIM(?))
              AND puntos = ?
        `;

        const resultadoDuplicado = await consultar(
            sqlDuplicado,
            [nombre, descripcion, Number(puntos)]
        );

        if (Number(resultadoDuplicado[0].total) > 0) {
            return response.status(400).json({
                mensaje: "Ya existe un criterio igual"
            });
        }

    } catch (error) {
        console.error("Error al verificar criterio duplicado:", error);
        return response.status(500).json({
            mensaje: "Error al verificar criterios duplicados."
        });
    }

    const sql = `
        INSERT INTO CriterioPuntuacion 
        (nombre, descripcion, puntos)
        VALUES (?, ?, ?)
    `;

    db.query(sql, [nombre, descripcion, puntos], (error) => {
        if (error) {
            console.error("Error en INSERT Criterio:", error);
            return response.status(500).json({ error: "Error al insertar", detalle: error });
        }
        response.json({ mensaje: "Criterio creado" });
    });
});

// PUT -- EDITAR UN CRITERIO
router.put("/:id", async (request, response) => {

    const id = request.params.id;
    const { nombre, descripcion, puntos, motivo_cambio } = request.body;

    // VALIDAR CAMPOS (mismas reglas que el frontend)
    const errorCampos = validarCamposCriterio(nombre, descripcion, puntos);

    if (errorCampos) {
        return response.status(400).json({ mensaje: errorCampos });
    }

    // VALIDAR QUE NO EXISTA UN CRITERIO IGUAL (ignorandose a si mismo)
    try {
        const sqlDuplicado = `
            SELECT COUNT(*) AS total
            FROM criterioPuntuacion
            WHERE LOWER(TRIM(nombre)) = LOWER(TRIM(?))
              AND LOWER(TRIM(COALESCE(descripcion, ''))) = LOWER(TRIM(?))
              AND puntos = ?
              AND id_criterio <> ?
        `;

        const resultadoDuplicado = await consultar(
            sqlDuplicado,
            [nombre, descripcion, Number(puntos), id]
        );

        if (Number(resultadoDuplicado[0].total) > 0) {
            return response.status(400).json({
                mensaje: "Ya existe un criterio igual"
            });
        }

    } catch (error) {
        console.error("Error al verificar criterio duplicado:", error);
        return response.status(500).json({
            mensaje: "Error al verificar criterios duplicados."
        });
    }

    //Verificar si el criterio ya fue utilizado
    const sqlAsignacion = `
        SELECT COUNT (*) AS total
        FROM participacion_criterio
        WHERE id_criterio = ?
    `;
    
    db.query(sqlAsignacion, [id], (error, resultadoAsignacion) => {

        if(error){
            return response.status(500).json({
                mensaje: "Error al verificar el uso del criterio."
            });
        }

        const tieneAsignacion = Number(resultadoAsignacion[0].total) > 0;

        if (tieneAsignacion && (!motivo_cambio || !motivo_cambio.trim())) {

            return response.status(400).json({
                mensaje: "Debe indicar el motivo por que este criterio ya fue utilizado en una participacion.",
                requiereMotivo: true
            });
        }
        
        const sql = `
            UPDATE criterioPuntuacion
            SET 
                nombre = ?,
                descripcion = ?,
                puntos = ?
            WHERE id_criterio = ?
        `;
    
        db.query(sql, [nombre, descripcion, puntos, id], (error, result) => {

            if (error) {
                console.error(error);
                return response.status(500).json(error);
            }

            if (result.affectedRows === 0) {
                return response.status(404).json({
                    mensaje: "Criterio no encontrado"
                });
            }

            //si no fue registrado, no registrar en historial_cambios
            if(!tieneAsignacion){

                return response.json({
                    mensaje: "Criterio modificado correctamente.",
                    requiereMotivo: false
                });
            }

            const sqlHistorial = `
                INSERT INTO historial_cambios (tipo_cambio, descripcion_cambio, motivo_cambio, id_criterio) 
                VALUES (?,?,?,?)
            `;

            const descripcionCambio =
                `Se modificó el criterio ${id}. ` +
                `Nombre: ${nombre}. ` +
                `Descripción: ${descripcion}. ` +
                `Puntos: ${puntos}.`;

            db.query(sqlHistorial, ["EDICION CRITERIO" , descripcionCambio, motivo_cambio.trim(), id],
                (error) =>{
                    if(error){
                        return response.status(500).json(error);
                    }

                    response.json({
                        mensaje: "Criterio modificado correctamente.",
                        requiereMotivo: false
                    });
                }
            );
        });
    });
});


// DELETE -- ELIMINAR UN CRITERIO
router.delete("/:id", (request, response) => {

    const id = request.params.id;
    const { motivo_cambio } = request.body;

    const sqlCriterio = `
        SELECT nombre
        FROM criterioPuntuacion
        WHERE id_criterio = ?
    `;

    db.query(sqlCriterio, [id], (error, criterio) => {

        if (error) {
            return response.status(500).json(error);
        }

        if (criterio.length === 0) {
            return response.status(404).json({
                mensaje: "Criterio no encontrado"
            });
        }

        const nombreCriterio = criterio[0].nombre;

        const sqlAsignacion = `
            SELECT COUNT(*) AS total
            FROM participacion_criterio
            WHERE id_criterio = ?
        `;

        db.query(sqlAsignacion, [id], (error, resultadoAsignacion) =>{
            if(error){
                return response.status(500).json(error);
            }

            const tieneAsignacion = Number(resultadoAsignacion[0].total) > 0;

            if (tieneAsignacion && (!motivo_cambio || !motivo_cambio.trim())) {

                return response.status(400).json({
                    mensaje: "Debe indicar el motivo de la eliminación.",
                    requiereMotivo: true
                });
            }


            if(!tieneAsignacion){

                const sqlEliminar = `
                    DELETE FROM criterioPuntuacion
                    WHERE id_criterio = ?
                `;

                return db.query(
                    sqlEliminar,
                    [id],
                    (error, results) => {

                        if (error) {
                            return response.status(500).json(error);
                        }

                        if (results.affectedRows === 0) {
                            return response.status(404).json({
                                mensaje: "Criterio no encontrado"
                            });
                        }

                        response.json({
                            mensaje: "Criterio eliminado correctamente.",
                            requiereMotivo: false
                        });
                    }
                );
            }

            const sqlHistorial = `
                INSERT INTO historial_cambios
                (
                    tipo_cambio,
                    descripcion_cambio,
                    motivo_cambio,
                    id_criterio
                )
                VALUES (?, ?, ?, ?)
            `;
            
            const descripcionCambio =
                `Se eliminó el criterio ${id}. ` +
                `Nombre: ${nombreCriterio}.`;

            db.query(
                sqlHistorial,
                [
                    "ELIMINACION CRITERIO",
                    descripcionCambio,
                    motivo_cambio.trim(),
                    id
                ], (error) => {
    
                    if (error) {
                        return response.status(500).json({
                            mensaje: "No fue posible registrar el historial"
                        });
                    }


                    const sqlEliminar = `
                        DELETE FROM criterioPuntuacion
                        WHERE id_criterio = ?
                    `;

                    db.query(
                        sqlEliminar,
                        [id],
                        (error, results) => {

                            if (error) {
                                return response.status(500).json(error);
                            }

                            if (results.affectedRows === 0) {
                                return response.status(404).json({
                                    mensaje: "Criterio no encontrado"
                                });
                            }

                            response.json({
                                mensaje: "Criterio eliminado correctamente.",
                                requiereMotivo: false
                            });
                        }
                    );
                }
            );
        });
    });
});

module.exports = router;
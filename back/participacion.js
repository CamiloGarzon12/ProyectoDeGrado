const express = require("express");
const router = express.Router();
const db = require("./BASEDEDATOS/conexionBaseDeDatos");

const puntosExtra = {
    Participante: 2,
    Representante: 3,
    Monitor: 2,
    Competidor: 4,
    Semillero: 6,
    Expositor: 4,
    Organizador: 5
};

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


// GET - OBTENER ELEMENTOS PARTICIPACION
router.get("/", (request, response) => {
    const sql = `
        SELECT 
            participacion.id_participacion, 
            participacion.fecha_participacion, 
            participacion.tipo_participacion, 
            participacion.id_estudiante,   
            participacion.id_actividad, 
              
            estudiante.nombre_estudiante,
            estudiante.codigo_estudiante,      
            estudiante.programa_estudiante,    
            estudiante.facultad_estudiante, 

            actividad.nombre_actividad,
            actividad.id_area,
            participacion_criterio.id_criterio,
            participacion_criterio.nombre_criterio_aplicado AS nombre_criterio, 
            participacion_criterio.puntos_criterio_aplicado AS puntos_criterio


        FROM participacion
        LEFT JOIN estudiante ON participacion.id_estudiante = estudiante.id_estudiante
        LEFT JOIN actividad ON participacion.id_actividad = actividad.id_actividad
        LEFT JOIN participacion_criterio ON participacion.id_participacion = participacion_criterio.id_participacion
    `;

    db.query(sql, (error, results) => {
        if (error) {
            console.error("Error en la consulta:", error);
            return response.status(500).json(error);
        }
        response.json(results);
    });
});



// POST - REGISTRAR PARTICIPACION

router.post("/", async (request, response) => {

    const {
        id_estudiante,
        id_actividad,
        id_criterio,
        fecha_participacion,
        tipo_participacion
    } = request.body;

    // VALIDAR CAMPOS (mismas reglas que el frontend)

    if (!fecha_participacion) {
        return response.status(400).json({
            mensaje: "La fecha es obligatoria"
        });
    }

    if (!tipo_participacion || !puntosExtra[tipo_participacion]) {
        return response.status(400).json({
            mensaje: "Seleccione un tipo de participación"
        });
    }

    // VALIDAR QUE EL ESTUDIANTE EXISTA
    // (si no existe, la participación quedaría sin estudiante y sus puntos huérfanos)

    try {

        const resultadoEstudiante = await consultar(
            "SELECT id_estudiante FROM estudiante WHERE id_estudiante = ?",
            [id_estudiante]
        );

        if (resultadoEstudiante.length === 0) {
            return response.status(404).json({
                mensaje: "Estudiante no encontrado"
            });
        }

    } catch (error) {
        console.error("Error al validar el estudiante:", error);
        return response.status(500).json(error);
    }

    db.query(`
        SELECT 
            puntos_actividad, 
            cupos_actividad,
            fecha_actividad
        FROM actividad 
        WHERE id_actividad = ?`,
        [id_actividad],
        (error, resultado) => {

            if (error) {
                return response.status(500).json(error);
            }

            if (resultado.length === 0) {
                return response.status(404).json({
                    mensaje: "Actividad no encontrada"
                });
            }

            const cuposActividad =
                Number(resultado[0].cupos_actividad);

            const puntosActividad =
                Number(resultado[0].puntos_actividad);

            // VALIDAR SI LA ACTIVIDAD YA VENCIÓ

            const fechaActividad =
                new Date(resultado[0].fecha_actividad);

            const hoy = new Date();

            // La actividad sigue disponible durante todo el día
            fechaActividad.setHours(23, 59, 59, 999);
            hoy.setHours(0, 0, 0, 0);

            if (hoy > fechaActividad) {
                return response.status(400).json({
                    mensaje:
                        "No se puede registrar la participación porque la actividad ya venció."
                });
            }

            // VERIFICAR CUPOS

            const sqlCupos = `
                SELECT COUNT(*) AS total
                FROM participacion
                WHERE id_actividad = ?
            `;

            db.query(
                sqlCupos,
                [id_actividad],
                (error, resultadoCupos) => {

                    if (error) {
                        return response.status(500).json(error);
                    }

                    const estudiantesRegistrados =
                        Number(resultadoCupos[0].total);

                    // VALIDAR SI LA ACTIVIDAD ESTÁ LLENA

                    if (estudiantesRegistrados >= cuposActividad) {
                        return response.status(400).json({
                            mensaje:
                                "La actividad ya alcanzó el número máximo de cupos."
                        });
                    }

                    // BUSCAR CRITERIO

                    db.query(
                        `SELECT
                            id_criterio,
                            nombre, 
                            puntos 
                        FROM criterioPuntuacion 
                        WHERE id_criterio = ?`,
                        [id_criterio],
                        (error, resultadoCriterio) => {

                            if (error) {
                                return response.status(500).json(error);
                            }

                            if (resultadoCriterio.length === 0) {
                                return response.status(404).json({
                                    mensaje: "Criterio no encontrado"
                                });
                            }

                            const criterio =
                                resultadoCriterio[0];

                            const nombreCriterio =
                                criterio.nombre;

                            const puntosCriterio =
                                Number(criterio.puntos);

                            const puntosTipo =
                                puntosExtra[tipo_participacion] || 0;

                            const puntosTotales =
                                puntosActividad +
                                puntosTipo +
                                puntosCriterio;

                            // INSERTAR PARTICIPACIÓN

                            db.query(
                                `INSERT INTO participacion 
                                (
                                    fecha_participacion,
                                    tipo_participacion,
                                    id_actividad,
                                    id_estudiante
                                ) 
                                VALUES (?, ?, ?, ?)`,
                                [
                                    fecha_participacion,
                                    tipo_participacion,
                                    id_actividad,
                                    id_estudiante
                                ],
                                (error, resultado) => {

                                    if (error) {

                                        // VALIDAR PARTICIPACIÓN DUPLICADA

                                        if (error.code === "ER_DUP_ENTRY") {
                                            return response.status(400).json({
                                                mensaje:
                                                    "El estudiante ya está registrado en esta actividad."
                                            });
                                        }

                                        return response.status(500).json(error);
                                    }

                                    const idParticipacion =
                                        resultado.insertId;

                                    // INSERTAR CRITERIO DE PARTICIPACIÓN

                                    db.query(
                                        `INSERT INTO participacion_criterio 
                                        (
                                            id_participacion,
                                            id_criterio, 
                                            nombre_criterio_aplicado,
                                            puntos_criterio_aplicado
                                        ) 
                                        VALUES (?, ?, ?, ?)`,
                                        [
                                            idParticipacion,
                                            id_criterio,
                                            nombreCriterio,
                                            puntosCriterio
                                        ],
                                        (error) => {

                                            if (error) {
                                                return response
                                                    .status(500)
                                                    .json(error);
                                            }

                                            // ACTUALIZAR PUNTOS DEL ESTUDIANTE

                                            db.query(
                                                `UPDATE estudiante
                                                SET puntos_acumulados = 
                                                    puntos_acumulados + ?
                                                WHERE id_estudiante = ?`,
                                                [
                                                    puntosTotales,
                                                    id_estudiante
                                                ],
                                                (error) => {

                                                    if (error) {
                                                        return response
                                                            .status(500)
                                                            .json(error);
                                                    }

                                                    // RESPUESTA FINAL

                                                    response.json({
                                                        mensaje:
                                                            "Participacion registrada correctamente",

                                                        idParticipacion:
                                                            idParticipacion,

                                                        idCriterio:
                                                            id_criterio,

                                                        puntosActividad:
                                                            puntosActividad,

                                                        puntosTipo:
                                                            puntosTipo,

                                                        puntosCriterio:
                                                            puntosCriterio,

                                                        puntosAsignados:
                                                            puntosTotales
                                                    });
                                                }
                                            );
                                        }
                                    );
                                }
                            );
                        }
                    );
                }
            );
        }
    );
});

// PUT - EDITAR UNA PARTICIPACIÓN 
router.put("/:id", (request, response) => {

    const id = request.params.id;
    const { id_estudiante, id_actividad, id_criterio, fecha_participacion, tipo_participacion, motivo_cambio, usar_snapshot } = request.body;

    //VALIDAR CAMBIO
    if (!motivo_cambio || !motivo_cambio.trim()) {
        return response.status(400).json({
            mensaje: "Debe ingresar un motivo para realizar el cambio."
        })
    }

    db.query(
        `SELECT 
            p.id_estudiante,
            p.id_actividad,
            p.tipo_participacion,
            
            pc.id_criterio,
            pc.nombre_criterio_aplicado,
            pc.puntos_criterio_aplicado,

            a.puntos_actividad
                

        FROM participacion p
        
        LEFT JOIN participacion_criterio pc ON p.id_participacion = pc.id_participacion
        LEFT JOIN actividad a ON p.id_actividad = a.id_actividad
        
        WHERE p.id_participacion = ?

        `, [id], (error, resultadoAnterior) => {
        if (error) {
            return response.status(500).json(error);
        }

        if (resultadoAnterior.length === 0) {
            return response.status(404).json({
                mensaje: "Participacion no encontrada"
            });
        }

        const anterior = resultadoAnterior[0];

        db.query(`
                SELECT historialRedencion.id_historial
                FROM historial historialAsignacion

                INNER JOIN historial historialRedencion
                    ON historialRedencion.id_estudiante = historialAsignacion.id_estudiante
                
                WHERE historialAsignacion.id_participacion = ?
                    AND historialAsignacion.tipo_accion = 'ASIGNACION'
                    AND historialRedencion.tipo_accion = 'REDENCION'
                    AND historialRedencion.id_historial > historialAsignacion.id_historial
                LIMIT 1      

                `, [id], (error, resultadoRedencion) => {
            if (error) {
                console.log('error verificando redencion ', error);
                return response.status(500).json(error);
            }

            if (resultadoRedencion.length > 0) {
                return response.status(400).json({
                    mensaje: "Esta participacion no puede editarse por que los puntos ya fueron utilizados en una redencion."
                });
            }

            const puntosExtraAnterior = puntosExtra[anterior.tipo_participacion] || 0;
            const puntosAnteriores = Number(anterior.puntos_actividad || 0) +
                Number(puntosExtraAnterior) +
                Number(anterior.puntos_criterio_aplicado || 0);


            // VALIDAR ACTIVIDAD NUEVA
            // VALIDAR ACTIVIDAD NUEVA
            db.query(`
                                SELECT 
                                    puntos_actividad,
                                    cupos_actividad,
                                    fecha_actividad
                                FROM actividad
                                WHERE id_actividad = ?
                            `,
                [id_actividad], (error, resultadoActividad) => {
                    if (error) {
                        return response.status(500).json(error);
                    }

                    if (resultadoActividad.length === 0) {
                        return response.status(404).json({
                            mensaje: "La actividad seleccionada no existe"
                        });
                    }

                    const nuevaActividad = resultadoActividad[0];

                    // VALIDAR SI LA ACTIVIDAD YA VENCIÓ
                    const fechaActividad = new Date(nuevaActividad.fecha_actividad);
                    const hoy = new Date();

                    // La actividad se puede registrar durante todo el día de su fecha
                    fechaActividad.setHours(23, 59, 59, 999);
                    hoy.setHours(0, 0, 0, 0);

                    if (hoy > fechaActividad) {
                        return response.status(400).json({
                            mensaje: "No se puede editar la participación porque la actividad ya venció."
                        });
                    }

                    //VALIDAR CUPOS
                    if (Number(id_actividad) !== Number(anterior.id_actividad)) {

                        db.query(`
                                    SELECT COUNT(*) AS total
                                    FROM participacion
                                    WHERE id_actividad = ?

                                    `, [id_actividad], (error, resultadoCupos) => {

                            if (error) {
                                return response.status(500).json(error);
                            }

                            const estudiantesRegistrados = Number(resultadoCupos[0].total);
                            const cuposActividad = Number(nuevaActividad.cupos_actividad);

                            if (estudiantesRegistrados >= cuposActividad) {
                                return response.status(400).json({
                                    mensaje: "La actividad ya alcanzó el número máximo de cupos"
                                });
                            }

                            continuarActualizacion();
                        }
                        );
                    } else {
                        continuarActualizacion();
                    }

                    function continuarActualizacion() {
                        let nombreCriterio;
                        let puntosCriterio;
                        let idCriterioGuardar;

                        if (usar_snapshot) {

                            // CONSERVAR EL CRITERIO HISTÓRICO
                            nombreCriterio = anterior.nombre_criterio_aplicado;
                            puntosCriterio = Number(anterior.puntos_criterio_aplicado || 0);
                            idCriterioGuardar = anterior.id_criterio;

                        } else {
                            db.query(`
                                        SELECT 
                                            id_criterio,
                                            nombre,
                                            puntos
                                        FROM criterioPuntuacion
                                        WHERE id_criterio = ?
                                        
                                        `, [id_criterio], (error, resultadoCriterio) => {

                                if (error) {
                                    return response.status(500).json(error);
                                }

                                if (resultadoCriterio.length === 0) {
                                    return response.status(400).json({
                                        mensaje: "El criterio seleccionado no existe"
                                    });
                                }

                                const nuevoCriterio = resultadoCriterio[0];

                                continuarConCriterio(
                                    nuevoCriterio.id_criterio,
                                    nuevoCriterio.nombre,
                                    Number(nuevoCriterio.puntos)
                                );
                            }
                            );
                            return;
                        }

                        continuarConCriterio(idCriterioGuardar, nombreCriterio, puntosCriterio);

                    }

                    function continuarConCriterio(idCriterioGuardar, nombreCriterio, puntosCriterio) {

                        const puntosExtraNuevo = puntosExtra[tipo_participacion] || 0;
                        const puntosNuevos = Number(nuevaActividad.puntos_actividad || 0) +
                            Number(puntosExtraNuevo) +
                            Number(puntosCriterio);

                        const diferenciaPuntos = puntosNuevos - puntosAnteriores;

                        console.log("===== EDICIÓN PARTICIPACIÓN =====");
                        console.log("Puntos actividad anterior:", anterior.puntos_actividad);
                        console.log("Puntos criterio anterior:", anterior.puntos_criterio_aplicado);
                        console.log("Puntos tipo anterior:", puntosExtraAnterior);
                        console.log("PUNTOS ANTERIORES:", puntosAnteriores);

                        console.log("Puntos actividad nuevo:", nuevaActividad.puntos_actividad);
                        console.log("Puntos criterio nuevo:", puntosCriterio);
                        console.log("Puntos tipo nuevo:", puntosExtraNuevo);
                        console.log("PUNTOS NUEVOS:", puntosNuevos);

                        console.log("DIFERENCIA:", diferenciaPuntos);
                        console.log("================================");

                        //ACTUALIZAR PARTICIPACION
                        db.query(`
                                        UPDATE participacion
                                        SET 
                                            id_estudiante = ?,
                                            id_actividad = ?,
                                            fecha_participacion = ?,
                                            tipo_participacion = ?
    
                                        WHERE id_participacion = ?
    
                                        `, [id_estudiante, id_actividad, fecha_participacion, tipo_participacion, id], (error) => {
                            if (error) {
                                if (
                                    error.code === "ER_DUP_ENTRY"
                                ) {
                                    return response.status(400).json({
                                        mensaje: "El estudiante ya está registrado en esta actividad."
                                    });
                                }

                                return response.status(500).json(error);
                            }



                            //ACTUALIZAR CRITERIO
                            db.query(`
                                                UPDATE participacion_criterio
                                                SET id_criterio = ?,        
                                                    nombre_criterio_aplicado = ?,
                                                    puntos_criterio_aplicado = ?
                                                WHERE id_participacion = ?
    
                                                `, [idCriterioGuardar, nombreCriterio, puntosCriterio, id], (error) => {
                                if (error) {
                                    return response.status(500).json(error);
                                }


                                //ACTUALIZAR PUNTOS
                                db.query(`
                                                        UPDATE estudiante 
                                                        SET puntos_acumulados = 
                                                            puntos_acumulados + ?
                                                        WHERE id_estudiante = ?
    
                                                        `, [diferenciaPuntos, id_estudiante], (error) => {
                                    if (error) {
                                        return response.status(500).json(error);
                                    }

                                    //REGISTRAR CAMBIO 
                                    const descripcionCambio =
                                        `Se modifico la participacion ${id}. ` +
                                        `Actividad: ${anterior.id_actividad} -> ${id_actividad} ` +
                                        `Criterio: ${anterior.nombre_criterio_aplicado} ` +
                                        `(${anterior.puntos_criterio_aplicado} pts) -> ` +
                                        `${nombreCriterio} (${puntosCriterio} pts). ` +
                                        `Tipo de participacion: ${anterior.tipo_participacion} -> ${tipo_participacion}. ` +
                                        `Puntos: ${puntosAnteriores} -> ${puntosNuevos} `;

                                    db.query(`
                                                                INSERT INTO historial_cambios (tipo_cambio, descripcion_cambio,
                                                                            motivo_cambio, id_estudiante, id_actividad, id_participacion)
                                                                VALUES (?, ?, ?, ?, ?, ?)
    
                                                                `, ['EDICION PARTICIPACION', descripcionCambio, motivo_cambio.trim(), id_estudiante, id_actividad, id], (error) => {
                                        if (error) {
                                            return response.status(500).json(error);
                                        }

                                        response.json({
                                            mensaje: "Participacion actualizada correctamente.",
                                            puntosAnteriores: puntosAnteriores,
                                            puntosNuevos: puntosNuevos,
                                            diferenciaPuntos: diferenciaPuntos
                                        });
                                    }
                                    );
                                }
                                );
                            }
                            );
                        }
                        );

                    }
                }
            );
        }
        )
    }
    );
}
);



// DELETE - ELIMINAR PARTICIPACION
router.delete("/:id", (request, response) => {
    const id = request.params.id;
    const { motivo_cambio } = request.body;

    if (!motivo_cambio || !motivo_cambio.trim()) {
        return response.status(400).json({
            mensaje: "Debe ingresar un motivo para eliminar la participación."
        });
    }


    //DATOS DE LA PARTICIPACION
    db.query(`
        SELECT 
            p.id_estudiante,
            p.id_actividad,
            p.tipo_participacion,
            pc.id_criterio,
            pc.nombre_criterio_aplicado,
            pc.puntos_criterio_aplicado,
            a.puntos_actividad
            

        FROM participacion p
        LEFT JOIN participacion_criterio pc ON p.id_participacion = pc.id_participacion
        LEFT JOIN actividad a ON p.id_actividad = a.id_actividad

        WHERE p.id_participacion = ?

        `, [id], (error, resultado) => {
        if (error) {
            console.error("ERROR OBTENIENDO PARTICIPACION:", error);
            return response.status(500).json(error);
        }

        if (resultado.length === 0) {
            return response.status(404).json({
                mensaje: "Participacion no encontrada."
            });
        }

        const participacion = resultado[0];

        db.query(`
                SELECT historialRedencion.id_historial
                FROM historial historialAsignacion

                INNER JOIN historial historialRedencion
                    ON historialRedencion.id_estudiante = historialAsignacion.id_estudiante

                WHERE historialAsignacion.id_participacion = ?
                    AND historialAsignacion.tipo_accion = 'ASIGNACION'
                    AND historialRedencion.tipo_accion = 'REDENCION'
                    AND historialRedencion.id_historial > historialAsignacion.id_historial

                LIMIT 1
            `, [id], (error, resultadoRedencion) => {

            if (error) {
                console.error("error verificando redencion:", error);
                return response.status(500).json(error);
            }

            if (resultadoRedencion.length > 0) {
                return response.status(400).json({
                    mensaje: "Esta participación no puede eliminarse porque sus puntos ya fueron utilizados en una redención."
                });
            }

            //CALCULAR PUNTOS A RESTAR
            const puntosActividad = Number(participacion.puntos_actividad || 0);
            const puntosTipo = Number(puntosExtra[participacion.tipo_participacion] || 0);
            const puntosCriterio = Number(participacion.puntos_criterio_aplicado || 0);

            const puntosRestar = puntosActividad + puntosTipo + puntosCriterio;


            db.query(`
                    UPDATE estudiante
                    SET puntos_acumulados = puntos_acumulados - ?
                    WHERE id_estudiante = ?

                    `, [puntosRestar, participacion.id_estudiante], (error) => {
                if (error) {
                    return response.status(500).json(error);
                }

                const descripcionCambio =
                    `Se elimino la participacion, id: ${id}. ` +
                    `Actividad: ${participacion.id_actividad} ` +
                    `Criterio: ${participacion.nombre_criterio_aplicado}  ` +
                    `(${participacion.puntos_criterio_aplicado} pts). ` +
                    `Tipo: ${participacion.tipo_participacion} ` +
                    `Puntos descontados: ${puntosRestar} `;

                db.query(`
                            INSERT INTO historial_cambios(tipo_cambio, descripcion_cambio, motivo_cambio, id_estudiante, id_actividad, id_participacion)
                            VALUES (?, ?, ?, ?, ?, ?)

                            `, ["ELIMINACION PARTICIPACION", descripcionCambio, motivo_cambio.trim(), participacion.id_estudiante, participacion.id_actividad, id], (error) => {
                    if (error) {

                        console.error("ERROR GUARDANDO HISTORIAL CAMBIOS:", error);
                        return response.status(500).json(error);
                    }


                    //ELIMINAR PARTICIPACION
                    db.query(`
                                    DELETE FROM participacion_criterio
                                    WHERE id_participacion = ?
                                    
                                    `, [id], (error) => {
                        if (error) {
                            console.error("ERROR ELIMINANDO CRITERIO:", error);
                            return response.status(500).json(error);
                        }
                        db.query(`
                                            DELETE FROM participacion
                                            WHERE id_participacion = ? 

                                            `, [id], (error) => {
                            if (error) {
                                console.error("ERROR ELIMINANDO PARTICIPACION:", error);
                                return response.status(500).json(error);
                            }

                            response.json({
                                mensaje: "Participacion eliminada correctamente",
                                puntosDescontados: puntosRestar
                            });
                        }
                        )
                    }
                    );
                }
                );
            }
            );
        }
        );
    });
});



// GET - ACTIVIDADES EN LAS QUE PARTICIPA UN ESTUDIANTE
router.get("/estudiante/:id_estudiante", (request, response) => {

    const idEstudiante = request.params.id_estudiante;

    const sql = `
        SELECT
            p.id_participacion,

            a.id_actividad,
            a.nombre_actividad,
            a.puntos_actividad,
            a.fecha_actividad,

            p.fecha_participacion,
            p.tipo_participacion,

            pc.id_criterio,
            pc.nombre_criterio_aplicado AS nombre_criterio,
            pc.puntos_criterio_aplicado AS puntos_criterio,

            (
                a.puntos_actividad +
                pc.puntos_criterio_aplicado +
                CASE p.tipo_participacion
                    WHEN 'Monitor' THEN 2
                    WHEN 'Semillero' THEN 6
                    WHEN 'Representante' THEN 3
                    WHEN 'Expositor' THEN 4
                    WHEN 'Competidor' THEN 4
                    WHEN 'Organizador' THEN 5
                    WHEN 'Participante' THEN 2
                    ELSE 0
                END
            ) AS puntos_totales

        FROM participacion p

        INNER JOIN actividad a ON p.id_actividad = a.id_actividad
        LEFT JOIN participacion_criterio pc ON p.id_participacion = pc.id_participacion

        WHERE p.id_estudiante = ?

        ORDER BY p.fecha_participacion DESC
    `;

    db.query(sql, [idEstudiante], (error, results) => {

        if (error) {
            return response.status(500).json(error);
        }

        response.json(results);
    });

});

module.exports = router;

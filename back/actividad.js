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

// VALIDACIONES DE CAMPOS (mismas reglas que el frontend)
const validarCamposActividad = (
    nombre_actividad,
    descripcion_actividad,
    fecha_actividad,
    localizacion_actividad,
    puntos_actividad
) => {

    if (!nombre_actividad || !nombre_actividad.trim()) {
        return "El nombre es obligatorio";
    }

    if (nombre_actividad.length < 3) {
        return "Mínimo 3 caracteres";
    }

    if (nombre_actividad.length > 50) {
        return "Máximo 50 caracteres";
    }

    if (!fecha_actividad) {
        return "La fecha es obligatoria";
    }

    if (!descripcion_actividad || !descripcion_actividad.trim()) {
        return "La descripción es obligatoria";
    }

    if (descripcion_actividad.length > 300) {
        return "Máximo 300 caracteres";
    }

    if (!localizacion_actividad || !localizacion_actividad.trim()) {
        return "La ubicación es obligatoria";
    }

    if (localizacion_actividad.length > 50) {
        return "Máximo 50 caracteres";
    }

    if (
        puntos_actividad === null ||
        puntos_actividad === undefined ||
        puntos_actividad === "" ||
        isNaN(Number(puntos_actividad))
    ) {
        return "Los puntos son obligatorios";
    }

    if (Number(puntos_actividad) <= 0) {
        return "Los puntos deben ser mayores a 0";
    }

    if (Number(puntos_actividad) > 100) {
        return "Los puntos no pueden ser mayores a 100";
    }

    return null;
};

// GET  OBTENER LAS ACTIVIDADES
router.get("/", (request, response) => {
    const sql = `
        SELECT 
            act.id_actividad,
            act.nombre_actividad,
            act.descripcion_actividad,
            act.cupos_actividad,
            act.fecha_actividad,
            act.localizacion_actividad,
            act.puntos_actividad,
            act.id_area,
            ar.nombre_area,

            COUNT (p.id_participacion) AS inscritos,
            (act.cupos_actividad - COUNT (p.id_participacion)) AS cupos_disponibles,

            CASE 
                WHEN COUNT (p.id_participacion) >= act.cupos_actividad
                THEN true
                ELSE false
            END AS cerrada

        FROM actividad act
        JOIN area ar ON act.id_area = ar.id_area
        LEFT JOIN participacion p ON act.id_actividad = p.id_actividad

        GROUP BY
            act.id_actividad,
            act.nombre_actividad,
            act.descripcion_actividad,
            act.cupos_actividad,
            act.fecha_actividad,
            act.localizacion_actividad,
            act.puntos_actividad,
            act.id_area,
            ar.nombre_area

    `;
    db.query(sql, (error, results) => {
        if (error) return response.status(500).json(error);
        response.json(results);
    });
});


// POST CREAR UNA ACTIVIDAD
router.post("/", async (request, response) => {
    const { 
        nombre_actividad, 
        descripcion_actividad, 
        cupos_actividad,
        fecha_actividad, 
        localizacion_actividad, 
        puntos_actividad, 
        id_area 
    } = request.body;

    // VALIDAR QUE LOS CUPOS SEA UN NÚMERO ENTERO MAYOR QUE 0
    if (!Number.isInteger(Number(cupos_actividad)) || Number(cupos_actividad) <= 0 ) {

        return response.status(400).json({
             mensaje: "Los cupos deben ser un número entero mayor que 0."
        });
    }

    // VALIDAR CAMPOS (mismas reglas que el frontend)
    const errorCampos = validarCamposActividad(
        nombre_actividad,
        descripcion_actividad,
        fecha_actividad,
        localizacion_actividad,
        puntos_actividad
    );

    if (errorCampos) {
        return response.status(400).json({ mensaje: errorCampos });
    }

    // VALIDAR QUE EL ÁREA EXISTA Y QUE NO EXISTA OTRA ACTIVIDAD CON ESE NOMBRE
    try {

        const resultadoArea = await consultar(
            "SELECT id_area FROM area WHERE id_area = ?",
            [id_area]
        );

        if (resultadoArea.length === 0) {
            return response.status(400).json({ mensaje: "Seleccione un área" });
        }

        const resultadoDuplicado = await consultar(
            `
                SELECT COUNT(*) AS total
                FROM actividad
                WHERE LOWER(TRIM(nombre_actividad)) = LOWER(TRIM(?))
            `,
            [nombre_actividad]
        );

        if (Number(resultadoDuplicado[0].total) > 0) {
            return response.status(400).json({
                mensaje: "Ya existe una actividad con ese nombre"
            });
        }

    } catch (error) {
        console.error("Error al validar la actividad:", error);
        return response.status(500).json(error);
    }

    const sql = `
        INSERT INTO actividad 
        (nombre_actividad, descripcion_actividad, cupos_actividad, fecha_actividad, localizacion_actividad, puntos_actividad, id_area)
        VALUES (?, ?, ?, ?, ?, ?, ?)
    `;

    db.query(sql, [nombre_actividad, descripcion_actividad, cupos_actividad, fecha_actividad, localizacion_actividad, puntos_actividad, id_area],
        (error) => {
            if (error) {
                console.error("Error en INSERT:", error);
                return response.status(500).json({ error: "Error al insertar", detalle: error });
            }
            response.json({ mensaje: "Actividad creada" });
        });
});


// PUT  EDITAR UNA ACTIVIDAD 
router.put("/:id", async (request, response) => {

    const id = request.params.id;

    const {
        nombre_actividad,
        descripcion_actividad,
        cupos_actividad,
        fecha_actividad,
        localizacion_actividad,
        puntos_actividad,
        id_area,
        motivo_cambio
    } = request.body;
    

    if (!Number.isInteger(Number(cupos_actividad)) || Number(cupos_actividad) <= 0 ) {
        
        return response.status(400).json({
             mensaje: "Los cupos deben ser un número entero mayor que 0."
        });
    }

    // VALIDAR LOS DEMÁS CAMPOS (mismas reglas que el frontend)
    const errorCampos = validarCamposActividad(
        nombre_actividad,
        descripcion_actividad,
        fecha_actividad,
        localizacion_actividad,
        puntos_actividad
    );

    if (errorCampos) {
        return response.status(400).json({ mensaje: errorCampos });
    }

    // VALIDAR QUE EL ÁREA EXISTA Y QUE NO EXISTA OTRA ACTIVIDAD CON ESE NOMBRE
    try {

        const resultadoArea = await consultar(
            "SELECT id_area FROM area WHERE id_area = ?",
            [id_area]
        );

        if (resultadoArea.length === 0) {
            return response.status(400).json({ mensaje: "Seleccione un área" });
        }

        const resultadoDuplicado = await consultar(
            `
                SELECT COUNT(*) AS total
                FROM actividad
                WHERE LOWER(TRIM(nombre_actividad)) = LOWER(TRIM(?))
                  AND id_actividad <> ?
            `,
            [nombre_actividad, id]
        );

        if (Number(resultadoDuplicado[0].total) > 0) {
            return response.status(400).json({
                mensaje: "Ya existe una actividad con ese nombre"
            });
        }

    } catch (error) {
        console.error("Error al validar la actividad:", error);
        return response.status(500).json(error);
    }

    const sqlValidar = `
        SELECT 
            fecha_actividad, 
            cupos_actividad,
            puntos_actividad
        FROM actividad
        WHERE id_actividad = ?
    `;


    const ejecutarActualizacion = (estudiantesRegistrados, puntosActividadAnterior) => {

        const puntosActividadNuevo = Number(puntos_actividad || 0);
        const diferenciaPuntos = puntosActividadNuevo - puntosActividadAnterior;

        const sql = `
            UPDATE actividad
            SET
                nombre_actividad = ?,
                descripcion_actividad = ?,
                cupos_actividad = ?,
                fecha_actividad = ?,
                localizacion_actividad = ?,
                puntos_actividad = ?,
                id_area = ?

            WHERE id_actividad = ?
        `;

        const actualizarActividad = () => {
            db.query(sql, [nombre_actividad, descripcion_actividad, cupos_actividad, fecha_actividad, 
                            localizacion_actividad, puntos_actividad, id_area, id],
                (error) => {
                    
                    if(error){
                        return response.status(500).json(error);
                    }
    
    
                    //REGISTRAR HISTORIAL CAMBIOS SI HUBO PARTICIPACIONES
                    if(estudiantesRegistrados > 0){
                        const descripcionCambio = 
                            `Se modificó la actividad ${id}. ` +
                            `Nombre: ${nombre_actividad}. ` +
                            `Cupos: ${cupos_actividad}. ` +
                            `Fecha: ${fecha_actividad}. ` +
                            `Área: ${id_area}. ` +
                            `Puntos: ${puntosActividadAnterior} -> ${puntosActividadNuevo}. `;
    
                        db.query(`
                            INSERT INTO historial_cambios (tipo_cambio, descripcion_cambio, motivo_cambio, id_actividad) 
                            VALUES (?, ?, ?, ?)    
    
                            `,["EDICION ACTIVIDAD", descripcionCambio, motivo_cambio.trim(), id], (error) => {
                                if(error){
                                    return response.status(500).json(error);
                                }
    
                                response.json({
                                    mensaje: "Actividad modificada correctamente.",
                                    puntosAnteriores: puntosActividadAnterior,
                                    puntosNuevos: puntosActividadNuevo,
                                    diferenciaPuntos: diferenciaPuntos
                                });
                            }
                        );
                    } else {
                        response.json({
                            mensaje: "Actividad modificada correctamente",
                            puntosAnteriores: puntosActividadAnterior,
                            puntosNuevos: puntosActividadNuevo,
                            diferenciaPuntos: diferenciaPuntos
                        });
                    }
    
                }
            );
        };
    
    
        
        const actualizarPuntosEstudiante = () => {
            if(diferenciaPuntos === 0 || estudiantesRegistrados === 0){
                return actualizarActividad();
            }
        
            const sqlParticipantes = `
                SELECT DISTINCT id_estudiante 
                FROM participacion
                WHERE id_actividad = ?
            `;

            db.query(sqlParticipantes, [id], (error, resultadoEstudiantes) => {
                if(error){
                    return response.status(500).json(error);
                }

                const actualizarEstudiante = (indice) => {
                    if(indice >= resultadoEstudiantes.length){
                        return actualizarActividad();
                        
                    }

                    const idEstudiante = resultadoEstudiantes[indice].id_estudiante;
                    db.query(`
                        UPDATE estudiante 
                        SET puntos_acumulados = puntos_acumulados + ?
                        WHERE id_estudiante = ?

                        `, [diferenciaPuntos, idEstudiante], (error) => {
                            if(error){
                                return response.status(500).json(error);
                            }

                            actualizarEstudiante(indice + 1);
                    });
                };

                actualizarEstudiante(0);
            });
        };
    
        actualizarPuntosEstudiante();
    };

    db.query(sqlValidar, [id], (error, resultado) => {

        if(error){
            return response.status(500).json(error);
        }


        if(resultado.length === 0){
            return response.status(404).json({
                mensaje:"Actividad no encontrada"
            });
        }

        const fechaActividad = String(resultado[0].fecha_actividad).split("T")[0];  
        const fechaHoy = new Date();
        
        const anio = fechaHoy.getFullYear();
        const mes = String(fechaHoy.getMonth() + 1).padStart(2, "0");
        const dia = String(fechaHoy.getDate()).padStart(2, "0");

        const fechaHoyFormato = `${anio}-${mes}-${dia}`;

        if (fechaActividad < fechaHoyFormato) {
            return response.status(400).json({
                mensaje: "No se puede modificar una actividad que ya ocurrió."
            });
        }

        // Verificar estudiantes asignados

        const sqlParticipaciones = `
            SELECT COUNT(*) AS total
            FROM participacion
            WHERE id_actividad = ?
        `;


        db.query(sqlParticipaciones,[id],(error, resultadoParticipacion) => {

                if(error){
                    return response.status(500).json(error);
                }
                
                const estudiantesRegistrados = Number(resultadoParticipacion[0].total);

                if (Number(cupos_actividad) < estudiantesRegistrados) {
                    return response.status(400).json({
                        mensaje:`No se pueden establecer ${cupos_actividad} cupos porque ya hay ${estudiantesRegistrados}
                                 estudiante(s) registrado(s) en esta actividad.`
                    });
                }

                if(estudiantesRegistrados > 0){
                    
                    // VALIDAR MOTIVO
                    if (!motivo_cambio || !motivo_cambio.trim()) {
                        return response.status(400).json({
                            mensaje: "Debe ingresar un motivo para modificar una actividad que ya tiene estudiantes registrados."
                        });
                    }

                     const sqlRedencion = `
                        SELECT historialAsignacion.id_participacion

                        FROM historial historialAsignacion

                        INNER JOIN historial historialRedencion
                            ON historialRedencion.id_estudiante =
                            historialAsignacion.id_estudiante

                        INNER JOIN participacion p
                            ON p.id_participacion =
                            historialAsignacion.id_participacion

                        WHERE p.id_actividad = ?
                            AND historialAsignacion.tipo_accion = 'ASIGNACION'
                            AND historialRedencion.tipo_accion = 'REDENCION'
                            AND historialRedencion.id_historial >
                                historialAsignacion.id_historial

                        LIMIT 1
                    `;

                    db.query(sqlRedencion, [id], (error, resultadoRedencion) => {
                        if(error){
                            return response.status(500).json(error);
                        }

                        const puntosBloqueados = resultadoRedencion.length > 0;

                        const puntosActividadAnterior = Number(resultado[0].puntos_actividad);
                        const puntosActividadNuevo = Number(puntos_actividad);

                        const fechaActividadAnterior = String(resultado[0].fecha_actividad).split('T')[0];
                        const fechaActividadNueva = String(fecha_actividad).split('T')[0];

                        const fechaFueModificada = fechaActividadAnterior !== fechaActividadNueva;

                        const cuposActividadAnterior = Number(resultado[0].cupos_actividad);
                        const cuposActividadNuevo = Number(cupos_actividad);

                        if (puntosBloqueados && puntosActividadNuevo !== puntosActividadAnterior) {
                            return response.status(400).json({
                                mensaje: "No se pueden modificar los puntos de esta actividad porque ya fueron utilizados en una redención."
                            });
                        }

                        if (puntosBloqueados && cuposActividadNuevo !== cuposActividadAnterior) {
                            return response.status(400).json({
                                mensaje: "No se pueden modificar los cupos de esta actividad porque ya hubo una redención."
                            });
                        }

                        // BLOQUEAR FECHA SI YA HUBO REDENCIÓN
                        if (puntosBloqueados && fechaFueModificada) {
                            return response.status(400).json({
                                mensaje: "No se puede modificar la fecha de esta actividad porque ya hubo una redención."
                            });
                        }
                       
                        ejecutarActualizacion(estudiantesRegistrados, puntosActividadAnterior);
                    });

                }else{
                    ejecutarActualizacion(estudiantesRegistrados, Number(resultado[0].puntos_actividad));
                }
            }
        );

    });

});


// DELETE ELIMINAR UNA ACTIVIDAD
router.delete("/:id", (request, response) => {

    const id = request.params.id;
    const {motivo_cambio} = request.body;

    // VALIDAR MOTIVO
    if (!motivo_cambio || !motivo_cambio.trim()) {
        return response.status(400).json({
            mensaje: "Debe ingresar un motivo para eliminar la actividad."
        });
    }

    db.query(`
        SELECT 
            p.id_participacion,
            p.id_estudiante,
            p.tipo_participacion,
            p.id_actividad,
            a.nombre_actividad,
            a.puntos_actividad,
            pc.id_criterio,
            pc.puntos_criterio_aplicado AS puntos_criterio
        
        FROM actividad a
        LEFT JOIN participacion p ON a.id_actividad = p.id_actividad
        LEFT JOIN participacion_criterio pc ON p.id_participacion = pc.id_participacion
        LEFT JOIN criterioPuntuacion c ON pc.id_criterio = c.id_criterio
        
        WHERE a.id_actividad = ?

        `,[id], (error, resultado) => {
            if(error){
                return response.status(500).json(error);
            }

            if(resultado.length === 0){
                return response.status(404).json({
                    mensaje: "Actividad no encontrada."
                });
            }

            const actividad = resultado[0];

            //VERIFICAR
            db.query(`
                SELECT historialAsignacion.id_participacion
                FROM historial historialAsignacion

                INNER JOIN historial historialRedencion 
                    ON historialRedencion.id_estudiante = historialAsignacion.id_estudiante
                INNER JOIN participacion p ON p.id_participacion = historialAsignacion.id_participacion

                WHERE p.id_actividad = ?
                    AND historialAsignacion.tipo_accion = 'ASIGNACION'
                    AND historialRedencion.tipo_accion = 'REDENCION'
                    AND historialRedencion.id_historial > historialAsignacion.id_historial
                
                LIMIT 1
                ` ,[id], (error, resultadoRedencion) => {
                    if(error){
                        console.error("ERROR VERIFICANDO REDENCION DE ACTIVIDAD:", error);
                            return response.status(500).json({
                                mensaje: "Error verificando las redenciones de la actividad.",
                                error: error.message
                            });
                    }

                    if(resultadoRedencion.length > 0){
                        return response.status(400).json({
                            mensaje: "No se puede eliminar esta actividad por que los puntos de una de sus participaciones ya fueron utilizados."
                        });
                    }

                    
                    //CALCULAR Y RESTASR PUNTOS
                    const estudiantes = {};

                    resultado.forEach(registro => {
                        if(registro.id_estudiante){
                            
                            const puntosActividad = Number(registro.puntos_actividad || 0);
                            const puntosTipo = Number(puntosExtra[registro.tipo_participacion] || 0);
                            const puntosCriterio = Number(registro.puntos_criterio || 0);

                            const puntosTotales = puntosActividad + 
                                                puntosTipo +
                                                puntosCriterio;
                            
                            if(!estudiantes[registro.id_estudiante]){
                                estudiantes[registro.id_estudiante] = 0;
                            }

                            estudiantes[registro.id_estudiante] += puntosTotales;
                        }
                    });

                    //restar puntos a cada estudianbte
                    const idsEstudiantes = Object.keys(estudiantes);

                    const restarPuntos = (indice) => {
                        if(indice >= idsEstudiantes.length){
                            registrarHistorial();
                            return;
                        }

                        const idEstudiante = idsEstudiantes[indice];
                        const puntos = estudiantes[idEstudiante];

                        db.query(`
                            UPDATE estudiante
                            SET puntos_acumulados = puntos_acumulados - ?
                            WHERE id_estudiante = ?

                            `, [puntos, idEstudiante], (error) => {
                                if(error){
                                    return response.status(500).json(error);
                                }

                                restarPuntos(indice + 1);
                            }
                        );
                    };


                    //REGISTRAR HISTORIAL
                    const registrarHistorial = () => {

                        const cantidadParticipaciones = resultado.filter(r => r.id_participacion).length;
                        const descripcionCambio = 
                                    `Se elimino la actividad: ${id} ` +
                                    `Nombre: ${actividad.nombre_actividad} ` +
                                    `Paricipaciones eliminadas: ${cantidadParticipaciones} `;
                                

                        db.query(`
                            INSERT INTO historial_cambios (tipo_cambio, descripcion_cambio, motivo_cambio, id_actividad)
                            VALUES (?, ?, ?, ?)

                            `, ["ELIMINACION ACTIVIDAD", descripcionCambio, motivo_cambio, id], (error) => {
                                if(error){
                                    return response.status(500).json(error);
                                }
                                
                                eliminarParticipaciones();
                            }
                        );
                    }

                    //ELIMINAR PARTICIPACIONES
                    const eliminarParticipaciones = () => {
                        db.query(`
                            DELETE pc
                            FROM participacion_criterio pc
                            INNER JOIN participacion p ON pc.id_participacion = p.id_participacion
                            WHERE p.id_actividad = ?

                            `,[id], (error) => {
                                if(error){
                                    return response.status(500).json(error);
                                }

                                db.query(`
                                    DELETE FROM participacion
                                    WHERE id_actividad = ?

                                    `, [id], (error) => {
                                        if(error){
                                            return response.status(500).json(error);
                                        }

                                        eliminarActividad();
                                    }
                                );
                            }
                        );
                    };


                    //ELIMINAR ACTIVIDAD
                    const eliminarActividad = () => {
                        
                        db.query(`
                            DELETE FROM actividad 
                            WHERE id_actividad = ?

                            `,[id], (error) => {
                                if(error){
                                    return response.status(500).json(error);
                                }

                                response.json({
                                    mensaje: "Actividad eliminada correctamente."
                                })
                                
                            }
                        );
                    };

                    restarPuntos(0);
                }
            );

        }
    );
});

// GET ESTUDIANTES INSCRITOS EN UNA ACTIVIDAD
router.get("/:id/estudiantes", (request, response) => {

    const id = request.params.id;

    const sql = `
        SELECT
            p.id_participacion,
            p.fecha_participacion,
            p.tipo_participacion,

            e.nombre_estudiante,
            e.codigo_estudiante,
            e.programa_estudiante,
            e.facultad_estudiante,
            e.correo_estudiante,
            e.semestre_estudiante,

            a.nombre_actividad,
            a.puntos_actividad,

            COALESCE(pc.criterios, '') AS criterios,
            COALESCE(pc.puntos_criterio, 0) AS puntos_criterio

        FROM participacion p

        INNER JOIN estudiante e
            ON e.id_estudiante = p.id_estudiante

        INNER JOIN actividad a
            ON a.id_actividad = p.id_actividad

        LEFT JOIN (
            SELECT
                id_participacion,
                GROUP_CONCAT(nombre_criterio_aplicado SEPARATOR ', ') AS criterios,
                SUM(puntos_criterio_aplicado) AS puntos_criterio
            FROM participacion_criterio
            GROUP BY id_participacion
        ) pc
            ON pc.id_participacion = p.id_participacion

        WHERE p.id_actividad = ?

        ORDER BY e.nombre_estudiante
    `;

    db.query(sql, [id], (error, results) => {

        if (error) {
            console.error("Error al obtener los inscritos:", error);
            return response.status(500).json({
                mensaje: "Error al obtener los estudiantes inscritos.",
                error: error.message
            });
        }

        const estudiantes = results.map((registro) => {

            const puntosActividad =
                Number(registro.puntos_actividad || 0);

            const puntosTipo =
                Number(puntosExtra[registro.tipo_participacion] || 0);

            const puntosCriterio =
                Number(registro.puntos_criterio || 0);

            return {
                ...registro,
                puntos_actividad: puntosActividad,
                puntos_tipo: puntosTipo,
                puntos_criterio: puntosCriterio,
                puntos_totales:
                    puntosActividad + puntosTipo + puntosCriterio
            };
        });

        response.json(estudiantes);
    });
});

module.exports = router;

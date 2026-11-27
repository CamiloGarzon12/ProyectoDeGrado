const express = require("express");
const router = express.Router();
const db = require("./BASEDEDATOS/conexionBaseDeDatos");

router.get("/excel", (request, response) =>{
    const {facultad, programa, area} = request.query;

    let filtroEstudiantes = [];
    let paramsEstudiantes = [];

    let filtroParticipaciones = [];
    let paramsParticipaciones = [];

    let filtroRedenciones = [];
    let paramsRedenciones = [];

    if (facultad && facultad !== "Todas"){
        filtroEstudiantes.push("e.facultad_estudiante = ?");
        paramsEstudiantes.push(facultad);

        filtroParticipaciones.push("e.facultad_estudiante = ?");
        paramsParticipaciones.push(facultad);

        filtroRedenciones.push("e.facultad_estudiante = ?");
        paramsRedenciones.push(facultad);
    } 

    if (programa && programa !== "Todos"){
        filtroEstudiantes.push("e.programa_estudiante = ?");
        paramsEstudiantes.push(programa);

        filtroParticipaciones.push("e.programa_estudiante = ?");
        paramsParticipaciones.push(programa);

        filtroRedenciones.push("e.programa_estudiante = ?");
        paramsRedenciones.push(programa);   
    }

    if (area && area !== "Todas"){
        filtroParticipaciones.push("ar.nombre_area = ?");
        paramsParticipaciones.push(area);
    }

    const whereEstudinates =
        filtroEstudiantes.length > 0
            ? "WHERE " + filtroEstudiantes.join(" AND ")
            : "";

    const whereParticipaciones = 
        filtroParticipaciones.length > 0
            ? "WHERE " + filtroParticipaciones.join(" AND ")
            : "";
            
    const whereRedenciones = 
        filtroRedenciones.length > 0
            ? "WHERE " + filtroRedenciones.join(" AND ")
            : "";

    
    const sqlEstudiante = `
        SELECT 
            e.id_estudiante,
            e.codigo_estudiante,
            e.nombre_estudiante,
            e.programa_estudiante,
            e.facultad_estudiante,
            e.semestre_estudiante,
            e.puntos_acumulados


        FROM estudiante e
        
        ${whereEstudinates}

        ORDER BY 
            e.nombre_estudiante
    `;

    const sqlParticipacion = `
        SELECT 
            e.id_estudiante,
            e.codigo_estudiante,
            e.nombre_estudiante,

            ac.nombre_actividad,
            ac.fecha_actividad,
            ac.puntos_actividad,

            ar.nombre_area,

            p.tipo_participacion,
            pc.nombre_criterio_aplicado,
            pc.puntos_criterio_aplicado AS puntos_criterio,

            CASE p.tipo_participacion
                WHEN 'Monitor' THEN 2
                WHEN 'Semillero' THEN 6
                WHEN 'Representante' THEN 3
                WHEN 'Expositor' THEN 4
                WHEN 'Competidor' THEN 4
                WHEN 'Organizador' THEN 5
                WHEN 'Participante' THEN 2
                ELSE 0
            END AS puntos_tipo,

            (
                ac.puntos_actividad +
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

        INNER JOIN estudiante e ON e.id_estudiante = p.id_estudiante
        INNER JOIN actividad ac ON ac.id_actividad = p.id_actividad
        INNER JOIN area ar ON ar.id_area = ac.id_area
        LEFT JOIN participacion_criterio pc ON pc.id_participacion = p.id_participacion
        
        ${whereParticipaciones}

        ORDER BY 
            e.nombre_estudiante,
            ac.fecha_actividad
    `;

    const sqlRedenciones = `
        SELECT 
            e.id_estudiante,
            e.codigo_estudiante,
            e.nombre_estudiante,
            
            r.nombre_producto_redimido AS nombre_producto,

            r.fecha_redencion,
            r.puntos_usados

        FROM redencion r
        INNER JOIN estudiante e ON e.id_estudiante = r.id_estudiante

        ${whereRedenciones}

        ORDER BY 
            e.nombre_estudiante,
            r.fecha_redencion
    `;

    db.query(sqlEstudiante, paramsEstudiantes, (error, estudianteData) => {
        if(error){
            console.log(error);
            return response.status(500).json({
                error:error.message
            });
        }

        db.query(sqlParticipacion, paramsParticipaciones, (error, participacionesData) => {
            console.log(participacionesData);
            if(error){
                console.log(error);
                return response.status(500).json({
                    error:error.message
                });
            }

            db.query(sqlRedenciones, paramsRedenciones, (error, redencionesData) => {
                if(error){
                    console.log(error);
                    return response.status(500).json({
                        error:error.message
                    });
                }


                const estudiantes = estudianteData.map(e=>({
                    id_estudiante:e.id_estudiante,
                    codigo_estudiante:e.codigo_estudiante,
                    nombre_estudiante:e.nombre_estudiante,
                    programa_estudiante:e.programa_estudiante,
                    facultad_estudiante:e.facultad_estudiante,
                    semestre_estudiante:e.semestre_estudiante,
                    puntos_acumulados:e.puntos_acumulados
                }));

                const participaciones = participacionesData.map(p=>({
                    id_estudiante:p.id_estudiante,
                    codigo_estudiante:p.codigo_estudiante,
                    nombre_estudiante:p.nombre_estudiante,
                    nombre_actividad:p.nombre_actividad,
                    nombre_area:p.nombre_area,
                    fecha_participacion:p.fecha_actividad,
                    tipo_participacion:p.tipo_participacion,
                    nombre_criterio:p.nombre_criterio,
                    puntos_actividad:p.puntos_actividad,
                    puntos_criterio:p.puntos_criterio,
                    puntos_tipo: p.puntos_tipo,
                    puntos_totales: p.puntos_totales
                }));

                const redenciones = redencionesData.map(r=>({
                    codigo_estudiante:r.codigo_estudiante,
                    nombre_estudiante:r.nombre_estudiante,
                    nombre_producto:r.nombre_producto,
                    fecha_redencion:r.fecha_redencion,
                    puntos_usados:r.puntos_usados
                }));

                const resumenMap = {};
                estudianteData.forEach(e=>{
                    resumenMap[e.id_estudiante]={
                        codigo_estudiante:e.codigo_estudiante,
                        nombre_estudiante:e.nombre_estudiante,
                        programa_estudiante:e.programa_estudiante,
                        facultad_estudiante:e.facultad_estudiante,

                        total_actividades:0,
                        total_participaciones:0,

                        puntos_acumulados:e.puntos_acumulados,
                        
                        total_redenciones:0,
                        
                        areas:{}
                    };
                });

                participacionesData.forEach(p=>{
                    const estudiante = resumenMap[p.id_estudiante];
                    if(estudiante){
                        estudiante.total_actividades++;
                        estudiante.total_participaciones++;

                        if(p.nombre_area){
                            estudiante.areas[p.nombre_area] = (estudiante.areas[p.nombre_area] || 0)+1;
                        }
                    }
                });


                redencionesData.forEach(r=>{
                    const estudiante = resumenMap[r.id_estudiante];
                    if(estudiante){
                        estudiante.total_redenciones++;
                    }
                });


                const resumen = Object.values(resumenMap).map(e=>{
                    let areaFavorita="";
                    let mayor=0;

                    Object.entries(e.areas).forEach(([area,cantidad])=>{
                        if(cantidad > mayor){
                            mayor = cantidad;
                            areaFavorita = area; 
                        }
                    });

                    return {
                        codigo_estudiante:e.codigo_estudiante,
                        nombre_estudiante:e.nombre_estudiante,
                        programa_estudiante:e.programa_estudiante,
                        facultad_estudiante:e.facultad_estudiante,

                        total_actividades:e.total_actividades,
                        total_participaciones:e.total_participaciones,
                        
                        puntos_acumulados:e.puntos_acumulados,

                        area_favorita:areaFavorita,

                        total_redenciones:e.total_redenciones
                    };
                });

                response.json({
                    estudiantes,
                    participaciones,
                    resumen,
                    redenciones
                });
            });
        });
    });
});

module.exports = router;
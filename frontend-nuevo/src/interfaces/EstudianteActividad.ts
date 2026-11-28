export interface EstudianteActividad {
    id_participacion: number;
    fecha_participacion: string;
    tipo_participacion: string;

    nombre_estudiante: string;
    codigo_estudiante: string | number;
    programa_estudiante: string;
    facultad_estudiante: string;
    correo_estudiante: string;
    semestre_estudiante: string;

    nombre_actividad: string;
    puntos_actividad: number;
    puntos_tipo: number;
    puntos_criterio: number;
    puntos_totales: number;

    criterios: string;
}

export interface ResumenDashboard {
    total_actividades: number;
    total_participantes: number;
    total_participaciones: number;
    total_puntos: number;
}


export interface TopEstudiante {
    id_estudiante: number;
    nombre_estudiante: string;
    programa_estudiante: string;
    puntos_acumulados: number;
}


export interface AreaMasActiva {
    id_area: number;
    nombre_area: string;
    total_participaciones: number;
}


export interface ProductoMasRedimido {
    id_producto: number;
    nombre_producto: string;
    imagen_producto: string;
    total_redenciones: number;
}


export interface UltimaActividad {
    id_actividad: number;
    nombre_actividad: string;
    fecha_actividad: string;
    localizacion_actividad: string;
    nombre_area: string;
}
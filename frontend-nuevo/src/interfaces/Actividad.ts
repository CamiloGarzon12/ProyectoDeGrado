export interface Actividad {
    id_actividad: number;
    nombre_actividad: string;
    fecha_actividad: string;
    id_area: number;
    nombre_area?: string;

    puntos_actividad: number;

    cupos_actividad: number;
    inscritos?: number;
    cupos_disponibles?: number;
    cerrada?: boolean;

    localizacion_actividad: string;
    descripcion_actividad: string;
}
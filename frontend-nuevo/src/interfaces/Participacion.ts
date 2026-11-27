export interface Estudiante {
    id_estudiante: number;
    codigo_estudiante: string;
    nombre_estudiante: string;
    programa_estudiante?: string;
    facultad_estudiante?: string;
}

export interface Actividad {
    id_actividad: number;
    nombre_actividad: string;
}

export interface Participacion {
    id_participacion?: number;
    id_estudiante: number;
    id_actividad: number;
    id_criterio: number;
    nombre_estudiante?: string; 
    nombre_actividad?: string;  
    nombre_criterio?: string;
    puntos_criterio?: number;   
    tipo_participacion: string;
    fecha_participacion: string;
    codigo_estudiante?: string; 
    programa_estudiante?: string;
    facultad_estudiante?: string;
}
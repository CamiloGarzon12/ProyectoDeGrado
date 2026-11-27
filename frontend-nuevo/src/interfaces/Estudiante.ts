export interface Estudiante {
    id_estudiante: number; 
    nombre_estudiante: string;
    codigo_estudiante: string;
    programa_estudiante: string;
    facultad_estudiante: string;
    correo_estudiante: string;
    tipo_participacion: string; 
    puntos_acumulados?: number; 
}
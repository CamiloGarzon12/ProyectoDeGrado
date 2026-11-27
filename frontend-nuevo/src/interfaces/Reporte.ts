export interface ReporteArea {
    id_area: number;
    nombre_area: string;
    total_actividades: number;
    total_estudiantes: number;
}

export interface EstudianteTop {
    posicion: number;
    nombre_estudiante: string;
    programa_academico: string;
    puntos_acumulados: number;
}

export interface ReporteEstudianteDetalle {
    codigo: string;
    nombre: string;
    puntos_totales: number;
    actividades_realizadas: {
        nombre_actividad: string;
        fecha: string;
        puntos: number;
    }[];
}

export interface ReporteExcel{
    estudiantes:any[];
    participaciones:any[];
    resumen:any[];
    redenciones:any[];    
}
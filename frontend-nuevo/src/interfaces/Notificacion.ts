export interface Notificacion {
    id_historial: number;
    fecha_historial: string;
    puntos_obtenidos: number;
    descripcion_accion: string;
    tipo_accion: string;
    nombre_estudiante: string;
    nombre_actividad: string | null;
}

export interface CambioNotificacion {

    id_cambio: number;
    tipo_cambio: string;
    descripcion_cambio: string;
    motivo_cambio: string;
    fecha_cambio: string;
    id_estudiante: number | null;
    id_actividad: number | null;
    id_participacion: number | null;
    id_criterio: number | null;
    id_producto: number | null;

    nombre_estudiante: string | null;
    nombre_actividad: string | null;
    nombre_criterio: string | null;
    nombre_producto: string | null;
}

export interface HistorialReporte {
    nombre_estudiante: string;
    fecha_historial: string;
    tipo_accion: string;
    descripcion_accion: string;
    puntos_obtenidos: number;
    estado?: string;
}

export interface ReporteNotificaciones {
    historial: HistorialReporte[];
    cambios: CambioNotificacion[];
}
export interface Redencion {
    id_redencion?: number;
    fecha_redencion?: string;
    puntos_antes?: number | null;
    puntos_usados?: number;
    puntos_despues?: number | null;
    estado_redencion?: string;
    id_estudiante: number;
    id_producto: number;
    nombre_estudiante?: string;
    codigo_estudiante?: number;
    puntos_acumulados?: number;
    nombre_producto_redimido?: string;
    imagen_producto?: string;
}
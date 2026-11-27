export interface Producto {
    id_producto?: number;
    nombre_producto: string;
    descripcion_producto: string;
    puntos_requeridos: number;
    stock_producto: number;
    imagen_producto?: string | File;
}
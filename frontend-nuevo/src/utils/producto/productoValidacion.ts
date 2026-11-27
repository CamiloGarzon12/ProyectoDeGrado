import { type Producto } from "../../interfaces/Producto";

export const validarProducto = (
    data: Producto,
    esEdicion: boolean
) => {

    const errores: Record<string, string> = {};

    if (!data.nombre_producto?.trim()) {
        errores.nombre_producto =
            "El nombre es obligatorio";
    }

    if (!data.descripcion_producto?.trim()) {
        errores.descripcion_producto =
            "La descripción es obligatoria";
    }

    if (
        !data.puntos_requeridos ||
        data.puntos_requeridos <= 0
    ) {
        errores.puntos_requeridos =
            "Debe ser mayor a 0";

    } else if (
        data.puntos_requeridos > 1000
    ) {
        errores.puntos_requeridos =
            "No puede ser mayor a 1000";
    }

    if (
        !data.stock_producto ||
        data.stock_producto <= 0
    ) {
        errores.stock_producto =
            "Debe ser mayor a 0";
    }

    if (!esEdicion) {

        if (
            !data.imagen_producto ||
            !(data.imagen_producto instanceof File)
        ) {

            errores.imagen_producto =
                "Debe seleccionar una imagen";
        }
    }

    return errores;
};
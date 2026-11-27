export const validarRedencion = (

    codigoBusqueda: string,
    estudianteActual: any,
    formData: any

) => {

    const nuevosErrores: Record<string, string> = {};

    // CÓDIGO

    if (!codigoBusqueda.trim()) {

        nuevosErrores.codigo =
            "Debe ingresar un código";

    } else if (!estudianteActual) {

        nuevosErrores.codigo =
            "Debe buscar un estudiante válido";
    }

    // PRODUCTO

    if (formData.id_producto === 0) {

        nuevosErrores.producto =
            "Seleccione un producto";
    }

    return nuevosErrores;
};
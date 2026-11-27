export const validarPuntos = (

    codigo: string,

    estudianteActual: any,

    actividadSeleccionada: string,

    criterioSeleccionado: string

) => {

    const err: Record<string, string> = {};

    if (!codigo.trim()) {

        err.codigo =
            "Ingrese el código del estudiante";
    }

    if (!estudianteActual) {

        err.estudiante =
            "Debe buscar un estudiante válido";
    }

    if (!actividadSeleccionada) {

        err.actividad =
            "Seleccione una actividad";
    }

    if (!criterioSeleccionado) {

        err.criterio =
            "Seleccione un criterio";
    }

    return err;
};


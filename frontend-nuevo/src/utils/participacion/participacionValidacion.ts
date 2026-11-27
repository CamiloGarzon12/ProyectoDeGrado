export const validarParticipacion = (
    busquedaCodigo: string,
    estudiante: any,
    formData: any
) => {

    const errors: Record<string, string> = {};

    if (!busquedaCodigo.trim()) {
        errors.id_estudiante = "Ingrese el código del estudiante";
    }

    if (!estudiante) {
        errors.id_estudiante = "Debe buscar un estudiante válido";
    }

    if (!formData.id_actividad) {
        errors.id_actividad = "Seleccione una actividad";
    }

    if (!formData.tipo_participacion) {
        errors.tipo_participacion = "Seleccione un tipo de participación";
    }

    return errors;
};
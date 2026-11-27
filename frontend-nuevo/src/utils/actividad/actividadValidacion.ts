import { type Actividad } from "../../interfaces/Actividad";

export const validarFormulario = (
    data: Partial<Actividad>,
    actividades: Actividad[]
) => {

    const nuevosErrores: Record<string, string> = {};

    // =========================
    // NOMBRE
    // =========================

    if (!data.nombre_actividad?.trim()) {

        nuevosErrores.nombre_actividad =
            "El nombre es obligatorio";

    } else if (data.nombre_actividad.length < 3) {

        nuevosErrores.nombre_actividad =
            "Mínimo 3 caracteres";

    } else if (data.nombre_actividad.length > 80) {

        nuevosErrores.nombre_actividad =
            "Máximo 80 caracteres";
    }

    const nombreExiste = actividades.some(act =>
        act.nombre_actividad
            .trim()
            .toLowerCase() ===
        data.nombre_actividad
            ?.trim()
            .toLowerCase()
        &&
        act.id_actividad !== data.id_actividad
    );

    if (nombreExiste) {

        nuevosErrores.nombre_actividad =
            "Ya existe una actividad con ese nombre";
    }

    // =========================
    // FECHA
    // =========================

    if (!data.fecha_actividad) {

        nuevosErrores.fecha_actividad =
            "La fecha es obligatoria";
    }

    // =========================
    // ÁREA
    // =========================

    if (!data.id_area || data.id_area === 0) {

        nuevosErrores.id_area =
            "Seleccione un área";
    }

    // =========================
    // PUNTOS
    // =========================

    if (data.puntos_actividad == null) {

        nuevosErrores.puntos_actividad =
            "Los puntos son obligatorios";

    } else if (data.puntos_actividad <= 0) {

    nuevosErrores.puntos_actividad =
        "Los puntos deben ser mayores a 0";

    } else if (data.puntos_actividad > 100) {

        nuevosErrores.puntos_actividad =
            "Los puntos no pueden ser mayores a 100";
    }

    // =========================
    // UBICACIÓN
    // =========================

    if (!data.localizacion_actividad?.trim()) {

        nuevosErrores.localizacion_actividad =
            "La ubicación es obligatoria";

    } else if (data.localizacion_actividad.length > 120) {

        nuevosErrores.localizacion_actividad =
            "Máximo 120 caracteres";
    }


    // =========================
    // CUPOS
    // =========================
    if (data.cupos_actividad == null){

        nuevosErrores.cupos = "Los cupos son obligatorios";

    } else if(!Number.isInteger(Number(data.cupos_actividad))){

        nuevosErrores.cupos = "Los cupos deben ser un número entero"

    } else if (Number(data.cupos_actividad) <= 0){
        nuevosErrores.cupos = "Los cupos deben ser mayores a 0";
    }


    // =========================
    // DESCRIPCIÓN
    // =========================

    if (!data.descripcion_actividad?.trim()) {

        nuevosErrores.descripcion_actividad =
            "La descripción es obligatoria";

    } else if (data.descripcion_actividad.length > 300) {

        nuevosErrores.descripcion_actividad =
            "Máximo 300 caracteres";
    }

    // =========================
    // VALIDACIÓN: DUPLICADO COMPLETO
    // =========================

    const duplicadoTotal = actividades.some(act => {

        // evitar que se compare consigo mismo en edición
        if (act.id_actividad === data.id_actividad) return false;

        return (
            act.nombre_actividad?.trim().toLowerCase() ===
                data.nombre_actividad?.trim().toLowerCase() &&

            act.fecha_actividad === data.fecha_actividad &&

            act.cupos_actividad === data.cupos_actividad &&
            act.id_area === data.id_area &&

            act.puntos_actividad === data.puntos_actividad &&

            act.localizacion_actividad?.trim().toLowerCase() ===
                data.localizacion_actividad?.trim().toLowerCase() &&

            act.descripcion_actividad?.trim().toLowerCase() ===
                data.descripcion_actividad?.trim().toLowerCase()
        );
    });

    if (duplicadoTotal) {
        nuevosErrores.general =
            "Ya existe una actividad exactamente igual";
    }

    return nuevosErrores;
};
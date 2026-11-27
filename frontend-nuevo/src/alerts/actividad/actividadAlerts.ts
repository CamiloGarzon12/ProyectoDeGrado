import Swal from "sweetalert2";

export const alertaFechaInvalida = () => {

    Swal.fire({
        icon: "error",
        title: "Fecha inválida",
        text:
            "La fecha de la actividad no puede ser anterior a la fecha actual"
    });
};

export const alertaActividadCreada = () => {

    Swal.fire({
        icon: "success",
        title: "Actividad creada",
        text:
            "La actividad fue registrada correctamente",
        timer: 2000,
        showConfirmButton: false
    });
};

export const alertaMotivoEdicion = async () => {
    return await Swal.fire({
        title: "Modificar actividad",
        text:
            "Esta actividad tiene estudiantes registrados. Debe indicar el motivo del cambio.",

        icon: "warning",

        input: "textarea",
        inputLabel: "Motivo de la modificación",
        inputPlaceholder: "Ingrese el motivo...",

        inputAttributes: {
            maxlength: "500"
        },

        showCancelButton: true,

        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",

        confirmButtonText: "Continuar",
        cancelButtonText: "Cancelar",

        inputValidator: (value) => {

            if (!value || !value.trim()) {
                return "Debe ingresar un motivo para modificar la actividad.";
            }

        }
    });
};

export const alertaActividadActualizada = () => {

    Swal.fire({
        icon: "success",
        title: "Actualizada",
        text:
            "Actividad actualizada correctamente",
        timer: 2000,
        showConfirmButton: false
    });
};

export const alertaActividadEliminada = () => {

    Swal.fire({
        icon: "success",
        title: "Eliminada",
        text:
            "Actividad eliminada correctamente",
        timer: 2000,
        showConfirmButton: false
    });
};

export const alertaFormularioIncompleto = () => {

    Swal.fire({
        icon: "warning",
        title: "Formulario incompleto",
        text:
            "Faltan campos obligatorios por completar"
    });
};

export const alertaErrorCrear = (
    mensaje?: string
) => {

    Swal.fire({
        icon: "error",
        title: "Error",
        text:
            mensaje ||
            "No se pudo crear la actividad"
    });
};

export const alertaErrorActualizar = (
    error?: string
) => {

    Swal.fire({
        icon: "error",
        title: "Error",
        text:
            error ||
            "No se pudo actualizar la actividad"
    });
};

export const alertaErrorEliminar = (
    error?: string
) => {

    Swal.fire({
        icon: "error",
        title: "Error",
        text:
            error ||
            "La actividad está vinculada a estudiantes"
    });
};

export const alertaConfirmarEliminacion = async () => {

    return await Swal.fire({
        title: "¿Eliminar actividad?",
        text: "Esta acción no se puede deshacer. Debe indicar el motivo.",
        icon: "warning",

        input: "textarea",
        inputLabel: "Motivo de la eliminación",
        inputPlaceholder: "Ingrese el motivo...",
        inputAttributes: {
            maxlength: "500"
        },

        showCancelButton: true,

        confirmButtonColor: "#d33",
        cancelButtonColor: "#3085d6",

        confirmButtonText: "Sí, eliminar",
        cancelButtonText: "Cancelar",

        inputValidator: (value) => {
            if (!value || !value.trim()) {
                return "Debe ingresar un motivo para eliminar la actividad.";
            }

            return undefined;
        }
    });
};
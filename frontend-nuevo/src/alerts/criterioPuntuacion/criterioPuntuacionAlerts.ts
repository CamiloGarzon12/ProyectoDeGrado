import Swal from "sweetalert2";


export const alertaMotivoCambio = async () => {

    return await Swal.fire({
        title: "Motivo del cambio",
        input: "textarea",
        inputLabel: "Motivo de la modificación",
        inputPlaceholder:
            "Escriba el motivo por el que se modifica el criterio...",
        inputAttributes: {
            "aria-label": "Motivo de la modificación"
        },
        icon: "warning",
        showCancelButton: true,
        confirmButtonText: "Continuar",
        cancelButtonText: "Cancelar",
        inputValidator: (value) => {

            if (!value || !value.trim()) {
                return "Debe indicar el motivo de la modificación";
            }
        }
    });
};

export const alertaMotivoEliminacion = async () => {

    return await Swal.fire({
        title: "Motivo de la eliminación",

        input: "textarea",

        inputLabel: "Motivo de la eliminación",

        inputPlaceholder:
            "Escriba el motivo por el que se elimina el criterio...",

        inputAttributes: {
            "aria-label": "Motivo de la eliminación"
        },

        icon: "warning",

        showCancelButton: true,

        confirmButtonColor: "#d33",

        cancelButtonColor: "#6c757d",

        confirmButtonText: "Continuar",

        cancelButtonText: "Cancelar",

        inputValidator: (value) => {

            if (!value || !value.trim()) {
                return "Debe indicar el motivo de la eliminación";
            }
        }
    });
};

export const alertaConfirmarEliminacion = async () => {

    return await Swal.fire({
        title: "¿Eliminar criterio?",
        text: "Esta acción no se puede deshacer",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#d33",
        cancelButtonColor: "#3085d6",
        confirmButtonText: "Sí, eliminar",
        cancelButtonText: "Cancelar"
    });
};


export const alertaCriterioEliminado = () => {

    return Swal.fire({
        icon: "success",
        title: "Eliminado",
        text: "Criterio eliminado correctamente",
        timer: 1500,
        showConfirmButton: false
    });
};


export const alertaErrorEliminar = (mensaje?: string) => {

    return Swal.fire({
        icon: "error",
        title: "Error",
        text: mensaje || "No fue posible eliminar el criterio"
    });
};


export const alertaCriterioActualizado = (mensaje?: string) => {

    return Swal.fire({
        icon: "success",
        title: "¡Actualizado!",
        text:
            mensaje ||
            "Criterio actualizado correctamente",

        timer: 2000,
        showConfirmButton: false
    });
};

export const alertaErrorActualizar = (mensaje?: string) => {

    return Swal.fire({
        icon: "error",
        title: "Error al actualizar",
        text: mensaje || "No fue posible actualizar el criterio"
    });
}


export const alertaCriterioCreado = () => {

    return Swal.fire({
        icon: "success",
        title: "¡Criterio creado!",
        text: "El criterio fue registrado correctamente",
        timer: 2000,
        showConfirmButton: false
    });
};
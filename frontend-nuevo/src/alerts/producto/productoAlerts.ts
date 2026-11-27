import Swal from "sweetalert2";

export const alertaProductoCreado = () => {

    Swal.fire({
        icon: "success",
        title: "¡Producto creado!",
        text: "El producto se registró correctamente",
        timer: 2000,
        showConfirmButton: false
    });

};

export const alertaProductoActualizado = (msg?: string) => {

    Swal.fire({
        icon: "success",
        title: "¡Actualizado!",
        text: msg || "Producto actualizado correctamente",
        timer: 2000,
        showConfirmButton: false
    });

};

export const alertaProductoEliminado = () => {

    Swal.fire({
        icon: "success",
        title: "¡Eliminado!",
        text: "Producto eliminado correctamente",
        timer: 2000,
        showConfirmButton: false
    });

};

export const alertaMotivoCambio = async () => {

    return await Swal.fire({
        title: "Motivo del cambio",
        input: "textarea",
        inputLabel: "Motivo de la modificación",

        inputPlaceholder:
            "Escriba el motivo por el que se modifica el producto...",

        inputAttributes: {
            "aria-label": "Motivo de la modificación"
        },

        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#6c757d",
        confirmButtonText: "Continuar",
        cancelButtonText: "Cancelar",
        inputValidator: (value) => {

            if (!value || !value.trim()) {
                return "Debe indicar el motivo de la modificación";
            }
        }
    });

};

export const alertaErrorActualizar = (mensaje?: string) => {

    Swal.fire({
        icon: "error",
        title: "Error",
        text:
            mensaje ||
            "No se pudo actualizar el producto"
    });

};

export const alertaErrorEliminar = (mensaje?: string) => {

    Swal.fire({
        icon: "error",
        title: "Error",
        text:
            mensaje ||
            "No se pudo eliminar el producto"
    });

};

export const alertaConfirmarEliminar = async () => {

    return await Swal.fire({

        title: "¿Eliminar producto?",
        text: "Esta acción no se puede deshacer",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#d33",
        cancelButtonColor: "#3085d6",
        confirmButtonText: "Sí, eliminar",
        cancelButtonText: "Cancelar"
    });

};
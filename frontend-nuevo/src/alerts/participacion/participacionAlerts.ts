import Swal from "sweetalert2";

export const alertaBusquedaSinResultados = () => {
    Swal.fire({
        icon: "info",
        title: "Sin resultados",
        text: "No se encontró un estudiante con ese código",
        timer: 2000,
        showConfirmButton: false
    });
};

export const alertaErrorBusqueda = () => {
    Swal.fire({
        icon: "error",
        title: "Error",
        text: "Error al buscar estudiante"
    });
};

export const alertaRegistroExitoso = () => {
    Swal.fire({
        icon: "success",
        title: "¡Registro exitoso!",
        text: "Participación registrada correctamente",
        timer: 2000,
        showConfirmButton: false
    });
};

export const alertaErrorRegistro = (msg?: string) => {
    Swal.fire({
        icon: "error",
        title: "Error",
        text: msg || "No fue posible registrar la participación"
    });
};

export const alertaMotivoCambioParticipacion = async () => { 
    return await Swal.fire({ 
        title: "Motivo del cambio", 
        input: "textarea", 
        inputLabel: "Motivo de la modificación", 
        inputPlaceholder: "Escriba el motivo por el que se modifica la participación...", 
        inputAttributes: { "aria-label": "Motivo de la modificación" },
        icon: "warning", showCancelButton: true, confirmButtonColor: "#3085d6", 
        cancelButtonColor: "#6c757d", 
        confirmButtonText: "Continuar", 
        cancelButtonText: "Cancelar", 
        inputValidator: (value) => { 
            if (!value || !value.trim()) 
            { 
                return "Debe indicar el motivo de la modificación"; 
            } 
        } 
    }); 
};

export const alertaConfirmarEliminacionParticipacion = async () => { 
    return await Swal.fire({ 
        title: "¿Eliminar registro?", 
        text: "Esta acción no se puede deshacer", 
        input: "textarea", inputLabel: "Motivo de la eliminación", 
        inputPlaceholder: "Escriba el motivo por el que se elimina la participación...", 
        inputAttributes: { "aria-label": "Motivo de la eliminación" }, 
        icon: "warning", showCancelButton: true, 
        confirmButtonColor: "#d33", 
        cancelButtonColor: "#3085d6", 
        confirmButtonText: "Sí, eliminar", 
        cancelButtonText: "Cancelar", 
        inputValidator: (value) => { 
            if (!value || !value.trim()) { 
                return "Debe indicar el motivo de la eliminación"; 
            } 
        } 
    }); 
};

export const alertaEliminado = () => {
    Swal.fire({
        icon: "success",
        title: "Eliminado",
        text: "Registro eliminado correctamente",
        timer: 2000,
        showConfirmButton: false
    });
};

export const alertaErrorEliminar = (msg?: string) => {
    Swal.fire({
        icon: "error",
        title: "Error",
        text: msg || "No se pudo eliminar el registro"
    });
};

export const alertaActualizado = (msg?: string) => {
    Swal.fire({
        icon: "success",
        title: "Actualizado",
        text: msg || "Registro actualizado correctamente"
    });
};

export const alertaErrorActualizar = (msg?: string) => {
    Swal.fire({
        icon: "error",
        title: "Error",
        text: msg || "No se pudo actualizar el registro"
    });
};
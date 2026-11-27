import Swal from "sweetalert2";

export const alertaErrorExportarNotificaciones = () => {

    Swal.fire({
        icon: "error",
        title: "Error",
        text: "No se pudo exportar el reporte. Intenta nuevamente."
    });
};

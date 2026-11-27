import Swal from "sweetalert2";

export const alertaEstudianteNoEncontrado = () => {

    Swal.fire({
        icon: "info",
        title: "Sin resultados",
        text: "No se encontró un estudiante con ese código",
        iconColor: "#38bdf8",
        showConfirmButton: false,
        timer: 1800
    });
};

import Swal from "sweetalert2";

export const alertaCampoCodigo = () => {

    Swal.fire({
        icon: "info",
        title: "Ingrese un código",
        text: "Debe ingresar un código de estudiante",
        iconColor: "#38bdf8",
        showConfirmButton: false,
        timer: 1800
    });
};

export const alertaCodigoInvalido = () => {

    Swal.fire({
        icon: "info",
        title: "Sin resultados",
        text: "No se encontró ningún estudiante con ese código",
        iconColor: "#38bdf8",
        showConfirmButton: false,
        timer: 1800
    });
};

export const alertaBusquedaExitosa = (
    nombre: string
) => {

    Swal.fire({
        icon: "success",
        title: "Estudiante encontrado",
        text: ` ${nombre}`,
        iconColor: "#22c55e",
        timer: 1800,
        showConfirmButton: false
    });
};

export const alertaErrorBusqueda = () => {

    Swal.fire({
        icon: "info",
        title: "Sin conexión",
        text: "No se pudo realizar la búsqueda",
        iconColor: "#38bdf8",
        showConfirmButton: false,
        timer: 1800
    });
};

export const alertaRedencionCreada = () => {

    Swal.fire({
        icon: "success",
        title: "Redención creada",
        text: "La redención fue registrada correctamente",
        iconColor: "#22c55e",
        timer: 2000,
        showConfirmButton: false
    });
};

export const alertaErrorRedencion = () => {

    Swal.fire({
        icon: "info",
        title: "No fue posible completar la acción",
        text: "No se pudo registrar la redención",
        iconColor: "#38bdf8",
        showConfirmButton: false,
        timer: 1800
    });
};
export const obtenerFechaHoy = () =>
    new Date().toISOString().split("T")[0];
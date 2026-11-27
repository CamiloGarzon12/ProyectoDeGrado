export const obtenerFechaHoy = () => {
    return new Date().toISOString().split("T")[0];
};
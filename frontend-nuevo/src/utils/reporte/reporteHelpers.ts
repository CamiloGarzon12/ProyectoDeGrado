export const convertirFecha = (fecha: string) => {
    if (!fecha) return null;

    const fechaLimpia = fecha.split("T")[0];
    const fechaConvertida = new Date(fechaLimpia + "T00:00:00");

    if (isNaN(fechaConvertida.getTime())) return null;

    return fechaConvertida;
};
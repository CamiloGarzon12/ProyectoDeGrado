import * as XLSX from "xlsx-js-style";
import { type CambioNotificacion } from "../../interfaces/Notificacion";

export const formatearFecha = (fecha?: string) => {
    if (!fecha) return "";

    return fecha.split("T")[0];
};

export const aplicarEstiloHoja = (hoja: XLSX.WorkSheet) => {

    const rango = XLSX.utils.decode_range(hoja["!ref"] || "A1");

    for (let fila = rango.s.r; fila <= rango.e.r; fila++) {
        for (let col = rango.s.c; col <= rango.e.c; col++) {

            const direccion = XLSX.utils.encode_cell({
                r: fila,
                c: col
            });

            if (!hoja[direccion]) continue;

            // ENCABEZADOS
            if (fila === 0) {

                hoja[direccion].s = {

                    font: { bold: true, color: { rgb: "FFFFFF" }, sz: 12 },
                    fill: { fgColor: { rgb: "1E3A8A" } },
                    alignment: { horizontal: "center", vertical: "center" },

                    border: {
                        top: { style: "thin" },
                        bottom: { style: "thin" },
                        left: { style: "thin" },
                        right: { style: "thin" }
                    }
                };

            } else {

                hoja[direccion].s = {

                    alignment: {
                        horizontal: "center",
                        vertical: "center",
                        wrapText: true
                    },

                    border: {
                        top: { style: "thin" },
                        bottom: { style: "thin" },
                        left: { style: "thin" },
                        right: { style: "thin" }
                    }

                };
            }
        }
    }
};

export const obtenerNombreActividad = (cambio: CambioNotificacion) => {

    if (cambio.nombre_actividad) {
        return cambio.nombre_actividad;
    }

    const descripcion = cambio.descripcion_cambio || "";
    const coincidencia = descripcion.match(
        /Nombre:\s*(.*?)(?:\. Cupos:|\. Participaciones eliminadas:|$)/
    );

    return coincidencia
        ? coincidencia[1].trim()
        : "No disponible";
};

export const obtenerNombreCriterio = (cambio: CambioNotificacion) => {

    if (cambio.nombre_criterio) {
        return cambio.nombre_criterio;
    }

    const descripcion = cambio.descripcion_cambio || "";
    const coincidencia = descripcion.match(
        /Nombre:\s*(.*?)(?:\. Descripción:|\. Puntos:|$)/
    );

    return coincidencia
        ? coincidencia[1].trim()
        : "No disponible";
};

export const obtenerNombreProducto = (cambio: CambioNotificacion) => {

    if (cambio.nombre_producto) {
        return cambio.nombre_producto;
    }

    const descripcion = cambio.descripcion_cambio || "";
    const coincidencia = descripcion.match(
        /Nombre:\s*(.*?)(?:\. Descripción:|\. Puntos requeridos:|$)/
    );

    return coincidencia
        ? coincidencia[1].trim()
        : "No disponible";
};

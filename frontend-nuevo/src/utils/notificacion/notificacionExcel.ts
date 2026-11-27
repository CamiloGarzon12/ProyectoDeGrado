import { API_URL } from "../../constans/api";
import * as XLSX from "xlsx-js-style";

import {
    type CambioNotificacion,
    type ReporteNotificaciones
} from "../../interfaces/Notificacion";

import {
    aplicarEstiloHoja,
    formatearFecha,
    obtenerNombreActividad,
    obtenerNombreCriterio,
    obtenerNombreProducto
} from "./notificacionHelpers";

export const generarReporteExcel = async () => {

    const response = await fetch(
        `${API_URL}/historial/reporte`
    );

    if (!response.ok) {
        throw new Error("No se pudo obtener el reporte");
    }

    const datosReporte: ReporteNotificaciones = await response.json();

    const historialCompleto = datosReporte.historial;
    const cambiosCompletos = datosReporte.cambios;

    // ===============================
    // NOTIFICACIONES
    // ===============================
    const datosExcel = historialCompleto.map((n) => ({
        "Estudiante": n.nombre_estudiante || "",
        "Fecha": formatearFecha(n.fecha_historial),
        "Tipo Acción": n.tipo_accion || "",
        "Descripción": n.descripcion_accion || "",
        "Puntos": n.puntos_obtenidos,
        "Estado": n.estado || "VIGENTE"
    }));

    // ===============================
    // CAMBIOS DEL SISTEMA
    // ===============================
    const cambiosParticipacion = cambiosCompletos
        .filter((c: CambioNotificacion) =>
            c.tipo_cambio === "EDICION PARTICIPACION" ||
            c.tipo_cambio === "ELIMINACION PARTICIPACION" ||
            c.tipo_cambio === "EDICION" ||
            c.tipo_cambio === "ELIMINACION"
        )
        .map((c) => ({
            "Fecha": formatearFecha(c.fecha_cambio),
            "Tipo de cambio": c.tipo_cambio || "",
            "Estudiante": c.nombre_estudiante || "",
            "Actividad": obtenerNombreActividad(c),
            "Descripción": c.descripcion_cambio || "",
            "Motivo": c.motivo_cambio || ""
        }));

    const cambiosActividad = cambiosCompletos
        .filter((c) =>
            c.tipo_cambio === "EDICION ACTIVIDAD" ||
            c.tipo_cambio === "ELIMINACION ACTIVIDAD"
        )
        .map((c) => ({
            "Fecha": formatearFecha(c.fecha_cambio),
            "Tipo de cambio": c.tipo_cambio || "",
            "Actividad": obtenerNombreActividad(c),
            "Descripción": c.descripcion_cambio || "",
            "Motivo": c.motivo_cambio || ""
        }));

    const cambiosCriterio = cambiosCompletos
        .filter((c) =>
            c.tipo_cambio === "EDICION CRITERIO" ||
            c.tipo_cambio === "ELIMINACION CRITERIO"
        )
        .map((c) => ({
            "Fecha": formatearFecha(c.fecha_cambio),
            "Tipo de cambio": c.tipo_cambio || "",
            "Criterio": obtenerNombreCriterio(c),
            "Descripción": c.descripcion_cambio || "",
            "Motivo": c.motivo_cambio || ""
        }));

    const cambiosProducto = cambiosCompletos
        .filter((c) =>
            c.tipo_cambio === "EDICION PRODUCTO" ||
            c.tipo_cambio === "ELIMINACION PRODUCTO"
        )
        .map((c) => ({
            "Fecha": formatearFecha(c.fecha_cambio),
            "Tipo de cambio": c.tipo_cambio || "",
            "Producto": obtenerNombreProducto(c),
            "Descripción": c.descripcion_cambio || "",
            "Motivo": c.motivo_cambio || ""
        }));

    // ===============================
    // PRODUCTOS MÁS REDIMIDOS
    // ===============================
    const productosAgrupados: Record<string, number> = {};

    historialCompleto
        .filter((n) => n.tipo_accion === "REDENCION")
        .forEach((n) => {

            const producto = n.descripcion_accion
                ?.replace("Redimió el producto", "")
                .trim();

            productosAgrupados[producto] =
                (productosAgrupados[producto] || 0) + 1;

        });

    const datosProductos = Object.entries(productosAgrupados)
        .map(([producto, cantidad]) => ({
            Producto: producto,
            "Veces redimido": cantidad
        }))
        .sort((a, b) => b["Veces redimido"] - a["Veces redimido"]);

    // ===============================
    // HOJAS
    // ===============================
    const hoja = XLSX.utils.json_to_sheet(datosExcel);
    aplicarEstiloHoja(hoja);
    hoja["!cols"] = [
        { wch: 35 },
        { wch: 15 },
        { wch: 18 },
        { wch: 60 },
        { wch: 12 },
        { wch: 18 }
    ];

    const hojaProductosRedimidos = XLSX.utils.json_to_sheet(datosProductos);
    aplicarEstiloHoja(hojaProductosRedimidos);
    hojaProductosRedimidos["!cols"] = [
        { wch: 40 },
        { wch: 20 }
    ];

    const hojaParticipaciones = XLSX.utils.json_to_sheet(cambiosParticipacion);
    aplicarEstiloHoja(hojaParticipaciones);
    hojaParticipaciones["!cols"] = [
        { wch: 15 },
        { wch: 30 },
        { wch: 30 },
        { wch: 40 },
        { wch: 60 },
        { wch: 50 }
    ];

    const hojaActividades = XLSX.utils.json_to_sheet(cambiosActividad);
    aplicarEstiloHoja(hojaActividades);
    hojaActividades["!cols"] = [
        { wch: 15 },
        { wch: 30 },
        { wch: 40 },
        { wch: 60 },
        { wch: 50 }
    ];

    const hojaCriterios = XLSX.utils.json_to_sheet(cambiosCriterio);
    aplicarEstiloHoja(hojaCriterios);
    hojaCriterios["!cols"] = [
        { wch: 15 },
        { wch: 30 },
        { wch: 40 },
        { wch: 60 },
        { wch: 50 }
    ];

    const hojaProductos = XLSX.utils.json_to_sheet(cambiosProducto);
    aplicarEstiloHoja(hojaProductos);
    hojaProductos["!cols"] = [
        { wch: 15 },
        { wch: 30 },
        { wch: 40 },
        { wch: 60 },
        { wch: 50 }
    ];

    // ===============================
    // LIBRO
    // ===============================
    const libro = XLSX.utils.book_new();

    XLSX.utils.book_append_sheet(libro, hoja, "Notificaciones");
    XLSX.utils.book_append_sheet(libro, hojaParticipaciones, "Cambios participación");
    XLSX.utils.book_append_sheet(libro, hojaActividades, "Cambios actividades");
    XLSX.utils.book_append_sheet(libro, hojaCriterios, "Cambios criterios");
    XLSX.utils.book_append_sheet(libro, hojaProductos, "Cambios productos");
    XLSX.utils.book_append_sheet(libro, hojaProductosRedimidos, "Productos más redimidos");

    XLSX.writeFile(libro, "reporte-notificaciones.xlsx");
};

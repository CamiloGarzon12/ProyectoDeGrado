import { useState, useMemo } from "react";
import * as XLSX from "xlsx-js-style";

import { useActividades } from "../hooks/useActividades";
import { useAreas } from "../hooks/useAreas";
import { useParticipaciones } from "../hooks/useParticipacion";

import { ReporteAreasGrafica } from "../sections/reporte/ReporteAreasGrafica";
import { ReporteActividadesGrafica } from "../sections/reporte/ReporteActividadesGrafica";
import { useReportes } from "../hooks/useReportes";

import { type ReporteArea } from "../interfaces/Reporte";

import { LimpiarFiltrosButton } from "../components/LimpiarFiltrosButton";

import "../assets/css/reporte.css";
    
const Reportes = () => {

    const { actividades } = useActividades();
    
    const { areas } = useAreas();
    const { participaciones } = useParticipaciones();
    const { obtenerReporte, estudiantes } = useReportes();

    const [filtroArea, setFiltroArea] = useState("Todas");
    const [busquedaActividad, setBusquedaActividad] = useState("");
    const [fechaDesde, setFechaDesde] = useState("");
    const [fechaHasta, setFechaHasta] = useState("");
    const [filtroPrograma, setFiltroPrograma] = useState("Todos");
    const [filtroFacultad,setFiltroFacultad] = useState("Todas");

    const hayFiltrosActivos =
        filtroArea !== "Todas" ||
        filtroPrograma !== "Todos" ||
        filtroFacultad !== "Todas" ||
        busquedaActividad !== "" ||
        fechaDesde !== "" ||
        fechaHasta !== "";

    const limpiarFiltros = () => {
        setFiltroArea("Todas");
        setFiltroPrograma("Todos");
        setFiltroFacultad("Todas");
        setBusquedaActividad("");
        setFechaDesde("");
        setFechaHasta("");
    };


    const programas = useMemo(() => {

        const estudiantesFiltrados =
            filtroFacultad === "Todas"
                ? estudiantes
                : estudiantes.filter(
                    e => e.facultad_estudiante === filtroFacultad
                );

        return [
            "Todos",
            ...new Set(
                estudiantesFiltrados
                    .map(e => e.programa_estudiante)
                    .filter(Boolean)
            )
        ];

    }, [estudiantes, filtroFacultad]);

    const facultades = [
        "Todas",
        ...new Set(
            estudiantes.map(
                e => e.facultad_estudiante
            )
        )
    ];

  
    // =========================
    // FECHAS SEGURAS
    // =========================
    const convertirFecha = (fecha: string) => {
        if (!fecha) return null;

        const fechaLimpia = fecha.split("T")[0];
        const fechaConvertida = new Date(fechaLimpia + "T00:00:00");

        if (isNaN(fechaConvertida.getTime())) return null;
        return fechaConvertida;
    };

    // =========================
    // MÉTRICAS GENERALES
    // =========================
    const totalActividades = actividades.length;
    const totalParticipaciones = participaciones.length;

    const totalParticipantes = new Set(
        participaciones.map(
            (participacion) => participacion.id_estudiante
        )
    ).size;

    // =========================
    // MÉTRICAS POR ÁREA
    // =========================
    const metricasReporte: ReporteArea[] = useMemo(() => {

        // FILTRAR PARTICIPACIONES POR FACULTAD Y PROGRAMA
        const participacionesFiltradas = participaciones.filter(
            (participacion) => {

                const cumpleFacultad =
                    filtroFacultad === "Todas" ||
                    participacion.facultad_estudiante === filtroFacultad;

                const cumplePrograma =
                    filtroPrograma === "Todos" ||
                    participacion.programa_estudiante === filtroPrograma;

                return cumpleFacultad && cumplePrograma;
            }
        );

        return areas
            .filter(
                (area): area is typeof area & { id_area: number } =>
                    typeof area.id_area === "number"
            )
            .filter(
                (area) =>
                    filtroArea === "Todas" ||
                    area.nombre_area === filtroArea
            )
            .map((area) => {

                // Actividades pertenecientes al área
                const actividadesDeArea = actividades.filter(
                    (actividad) =>
                        actividad.id_area === area.id_area
                );

                // IDs de las actividades del área
                const idsActividades =
                    actividadesDeArea.map(
                        (actividad) => actividad.id_actividad
                    );

                // Participaciones que cumplen:
                // Facultad + Programa + Área
                const totalParticipaciones =
                    participacionesFiltradas.filter(
                        (participacion) =>
                            idsActividades.includes(
                                participacion.id_actividad
                            )
                    ).length;

                return {
                    id_area: area.id_area,
                    nombre_area: area.nombre_area,
                    total_actividades: actividadesDeArea.length,
                    total_estudiantes: totalParticipaciones
                };
            });

    }, [
        actividades,
        areas,
        participaciones,
        filtroArea,
        filtroPrograma,
        filtroFacultad
    ]);

    // =========================
    // ACTIVIDADES FILTRADAS
    // =========================
    const actividadesMasParticipacion = useMemo(() => {

        let data = [...actividades];

        // ESTE FILTRO SOLO AFECTA LA GRÁFICA DE ACTIVIDADES
        if (fechaDesde || fechaHasta) {

            data = data.filter(actividad => {

                const fecha = convertirFecha(
                    actividad.fecha_actividad || ""
                );

                if (!fecha) return false;

                if (
                    fechaDesde &&
                    fecha < new Date(fechaDesde + "T00:00:00")
                ) {
                    return false;
                }

                if (
                    fechaHasta &&
                    fecha > new Date(fechaHasta + "T23:59:59")
                ) {
                    return false;
                }

                return true;

            });

        }

        // ESTE FILTRO SOLO AFECTA LA GRÁFICA DE ACTIVIDADES
        if (busquedaActividad.trim()) {

            data = data.filter(actividad =>
                actividad.nombre_actividad
                    ?.toLowerCase()
                    .includes(
                        busquedaActividad.toLowerCase()
                    )
            );

        }

        return data
            .map(actividad => ({
                ...actividad,
                inscritos: participaciones.filter(
                    participacion =>
                        participacion.id_actividad === actividad.id_actividad
                ).length
            }))
            .sort(
                (a, b) => b.inscritos - a.inscritos
            );

    }, [
        actividades,
        participaciones,
        fechaDesde,
        fechaHasta,
        busquedaActividad
    ]);

    // =========================
    // excel
    // =========================
    const aplicarEstiloHoja = (hoja: XLSX.WorkSheet) => {

        const rango = XLSX.utils.decode_range(hoja["!ref"] || "A1");

        for (let fila = rango.s.r; fila <= rango.e.r; fila++) {
            for (let col = rango.s.c; col <= rango.e.c; col++) {
                const direccion = XLSX.utils.encode_cell({
                    r: fila,
                    c: col
                });

                if (!hoja[direccion]) continue;
                if (fila === 0) {

                    hoja[direccion].s = {

                        font: {
                            bold: true,
                            color: { rgb: "FFFFFF" },
                            sz: 12
                        },

                        fill: {
                            fgColor: { rgb: "1E3A8A" }
                        },

                        alignment: {
                            horizontal: "center",
                            vertical: "center"
                        },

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

    const exportarExcel = async() => {
        console.log("Entró a exportar");
        try{
            const reporte = await obtenerReporte(
                filtroFacultad,
                filtroPrograma,
                filtroArea
            );
            console.log(reporte);

            const redencionesPorEstudiante = reporte.redenciones.reduce(
                (map: any, r: any) => {
                    if (!map[r.codigo_estudiante]) map[r.codigo_estudiante] = [];
                    map[r.codigo_estudiante].push(r);
                    return map;
                },
                {}
            );

            const formatearFecha = (fecha: string) => {
                if (!fecha) return "";
                const fechaSola = fecha.split("T")[0];
                const [anio, mes, dia] = fechaSola.split("-");
                return anio && mes && dia
                    ? `${dia}/${mes}/${anio}`
                    : fechaSola;
            };

            const detalleRedenciones = (redenciones: any[]) =>
                redenciones.length === 0
                    ? "-"
                    : redenciones.map((r) =>
                            `${r.nombre_producto} - Fecha redención: ${formatearFecha(r.fecha_redencion)} (${r.puntos_usados} pts)`
                        ).join("; ");

            const hojaEstudiantes = XLSX.utils.json_to_sheet(
                reporte.estudiantes.map((e: any) => {
                    const resumenEst = reporte.resumen.find(
                        (r: any) => r.codigo_estudiante === e.codigo_estudiante
                    ) || {};
                    const redencionesEst = redencionesPorEstudiante[e.codigo_estudiante] || [];

                    return {
                        "Código Estudiante": e.codigo_estudiante,
                        "Nombre Estudiante": e.nombre_estudiante,
                        "Programa Académico": e.programa_estudiante,
                        "Facultad": e.facultad_estudiante,
                        "Semestre": e.semestre_estudiante,
                        "Puntos Acumulados": e.puntos_acumulados,
                        "Total Actividades Participadas": resumenEst.total_actividades || 0,
                        "Total Participaciones Realizadas": resumenEst.total_participaciones || 0,
                        "Área Donde Más Participó": resumenEst.area_favorita || "",
                        "Total Productos Redimidos": resumenEst.total_redenciones || 0,
                        "Detalle Redenciones": detalleRedenciones(redencionesEst)
                    };
                })
            );

            const hojaParticipaciones = XLSX.utils.json_to_sheet(
                reporte.participaciones.map((p: any) => ({
                    "Código": p.codigo_estudiante,
                    "Estudiante": p.nombre_estudiante,
                    "Actividad": p.nombre_actividad,
                    "Área": p.nombre_area,
                    "Fecha": p.fecha_participacion
                        ? p.fecha_participacion.split("T")[0]
                        : "",
                    "Tipo participación": p.tipo_participacion,
                    "Puntos actividad": p.puntos_actividad,
                    "Puntos criterio": p.puntos_criterio,
                    "Puntos tipo": p.puntos_tipo,
                    "Total puntos": p.puntos_totales
                }))
            );

            aplicarEstiloHoja(hojaEstudiantes); 
            aplicarEstiloHoja(hojaParticipaciones); 
            
            hojaEstudiantes["!cols"] = [
                {wch: 16},
                {wch: 35},
                {wch: 30},
                {wch: 25},
                {wch: 15},
                {wch: 18},
                {wch: 24},
                {wch: 26},
                {wch: 28},
                {wch: 22},
                {wch: 60},
            ]
            
            hojaParticipaciones["!cols"] = [
                {wch: 15},
                {wch: 35},
                {wch: 35},
                {wch: 25},
                {wch: 18},
                {wch: 22},
                {wch: 18},
                {wch: 18},
                {wch: 15},
                {wch: 15},
            ]

            const libro = XLSX.utils.book_new();

            XLSX.utils.book_append_sheet(
                libro,
                hojaEstudiantes,
                "Informacion Estudiante"
            );

            XLSX.utils.book_append_sheet(
                libro,
                hojaParticipaciones,
                "Participaciones"
            );  

            XLSX.writeFile(
                libro,
                "Reporte_General.xlsx"
            );

        }catch(error){
            console.error("Error al exportar el reporte:", error);
        }
    
    };

    return (
      <section className="view-container">

            {/* HEADER */}
            <header className="view-header">

                <div className="titles">

                    <h2 className="main-title">
                        Reportes
                    </h2>

                    <p className="sub-title">
                        Reporte de areas y actividades
                    </p>

                </div>

            </header>

            {/* RESUMEN */}
            <section className="reporte-summary-grid">

                <div className="summary-card">
                    <div>Actividades</div>
                    <strong>{totalActividades}</strong>
                </div>

                <div className="summary-card">
                    <div>Participaciones</div>
                    <strong>{totalParticipaciones}</strong>
                </div>

                <div className="summary-card">
                    <div>Áreas</div>
                    <strong>{areas.length}</strong>
                </div>

                <div className="summary-card">
                    <div>Participantes</div>
                    <strong>{totalParticipantes}</strong>
                </div>

            </section>

            {/* GRÁFICA ÁREAS + SUS FILTROS */}
            <ReporteAreasGrafica
                metricas={metricasReporte}
                filtros={
                    <>

                        <div className="date-filters">
                            <div className="date-box">

                                <label>Facultad</label>

                                <select
                                    value={filtroFacultad}
                                    onChange={(e) => {
                                        setFiltroFacultad(e.target.value);
                                        setFiltroPrograma("Todos");
                                    }}
                                >

                                    {facultades.map((facultad) => (

                                        <option
                                            key={facultad}
                                            value={facultad}
                                        >
                                            {facultad}
                                        </option>

                                    ))}

                                </select>

                            </div>

                            <div className="date-box">

                                <label>Programa</label>

                                <select
                                    value={filtroPrograma}
                                    onChange={(e) =>
                                        setFiltroPrograma(e.target.value)
                                    }
                                >

                                    {programas.map((programa) => (

                                        <option
                                            key={programa}
                                            value={programa}
                                        >
                                            {programa}
                                        </option>

                                    ))}

                                </select>

                            </div>
                        </div>

                        <div className="filtros-grupo">

                            <span className="filter-title">Área</span>

                            <div className="filtros-scroll">

                                <button
                                    className={
                                        filtroArea === "Todas"
                                            ? "filter-card active"
                                            : "filter-card"
                                    }
                                    onClick={() => setFiltroArea("Todas")}
                                >
                                    Todas
                                </button>

                                {areas.map((area) => (

                                    <button
                                        key={area.id_area}
                                        className={
                                            filtroArea === area.nombre_area
                                                ? "filter-card active"
                                                : "filter-card"
                                        }
                                        onClick={() =>
                                            setFiltroArea(area.nombre_area)
                                        }
                                    >
                                        {area.nombre_area}
                                    </button>

                                ))}

                            </div>

                        </div>

                    </>
                }
            />

            {/* GRÁFICA ACTIVIDADES + SUS FILTROS */}
            <ReporteActividadesGrafica
                actividades={actividadesMasParticipacion}
                filtros={
                    <>

                        <div className="date-filters date-filters-actividades">

                            <div className="date-box date-box-busqueda">

                                <label>Buscar actividad</label>

                                <input
                                    type="text"
                                    placeholder="Buscar actividad..."
                                    value={busquedaActividad}
                                    onChange={(e) => setBusquedaActividad(e.target.value)}
                                    className="student-search"
                                />

                            </div>

                            <div className="date-field date-box-fecha">

                                <label>Desde</label>

                                <input
                                    type="date"
                                    value={fechaDesde}
                                    onChange={(e) => {

                                        const nuevaFecha = e.target.value;

                                        setFechaDesde(nuevaFecha);

                                        //  Si la fecha hasta queda inválida la limpia
                                        if (fechaHasta && fechaHasta < nuevaFecha) {
                                            setFechaHasta("");
                                        }
                                    }}
                                />

                            </div>

                            <div className="date-field date-box-fecha">

                                <label>Hasta</label>

                                <input
                                    type="date"
                                    value={fechaHasta}
                                    min={fechaDesde} // No deja escoger fechas menores
                                    onChange={(e) => setFechaHasta(e.target.value)}
                                />

                            </div>

                        </div>

                    </>
                }
            />

            <div className="reporte-acciones">

                <button
                    className="btnPDF"
                    onClick={exportarExcel}
                    aria-label="Exportar excel"
                    data-tooltip="Exportar excel"
                >
                    Excel
                </button>

                <LimpiarFiltrosButton
                    onLimpiar={limpiarFiltros}
                    disabled={!hayFiltrosActivos}
                />

            </div>

      
        </section>
    );
};

export default Reportes;
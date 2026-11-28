import { useEffect, useState } from "react";

import { type Actividad } from "../../interfaces/Actividad";
import { type EstudianteActividad } from "../../interfaces/EstudianteActividad";

const INSCRITOS_POR_PAGINA = 10;

interface Props {
    show: boolean;
    actividad: Actividad | null;
    estudiantes: EstudianteActividad[];
    loading: boolean;
    onClose: () => void;
}

export const ActividadEstudiantesModal = ({
    show,
    actividad,
    estudiantes,
    loading,
    onClose
}: Props) => {

    const [pagina, setPagina] = useState(1);

    const actividadId = actividad?.id_actividad;

    
    useEffect(() => {
        setPagina(1);
    }, [show, actividadId]);

    if (!show || !actividad) return null;

    const totalInscritos = actividad.inscritos ?? estudiantes.length;
    const cuposDisponibles = actividad.cupos_disponibles ?? 0;

    const totalPaginas = Math.max(
        1,
        Math.ceil(estudiantes.length / INSCRITOS_POR_PAGINA)
    );

    const paginaActual = Math.min(pagina, totalPaginas);

    const inicio = (paginaActual - 1) * INSCRITOS_POR_PAGINA;
    const fin = inicio + INSCRITOS_POR_PAGINA;

    const estudiantesVisibles = estudiantes.slice(inicio, fin);

    const formatearFecha = (fecha: string) => {
        if (!fecha) return "";
        const fechaSola = fecha.split("T")[0];
        const [anio, mes, dia] = fechaSola.split("-");
        return anio && mes && dia
            ? `${dia}/${mes}/${anio}`
            : fechaSola;
    };

    return (

        <section className="modal-overlay show-modal">

            <section className="modal-content modal-estudiantes">

                <button
                    type="button"
                    className="btn-close-modal"
                    onClick={onClose}
                >
                    <i className="fa-solid fa-xmark"></i>
                </button>

                <header className="modal-header">

                    <h3>Estudiantes inscritos</h3>

                    <p>
                        {actividad.nombre_actividad}
                        {" · "}
                        {totalInscritos} de {actividad.cupos_actividad} cupos
                        {" · "}
                        {cuposDisponibles} disponibles
                    </p>

                </header>

                {loading ? (

                    <div className="inscritos-estado">
                        <i className="fa-solid fa-spinner fa-spin"></i>
                        Cargando estudiantes...
                    </div>

                ) : estudiantes.length === 0 ? (

                    <div className="inscritos-estado">
                        <i className="fa-regular fa-user"></i>
                        No hay estudiantes inscritos en esta actividad.
                    </div>

                ) : (

                    <>

                    <div className="inscritos-table-wrapper">

                        <table className="inscritos-table">

                            <thead>
                                <tr>
                                    <th>Estudiante</th>
                                    <th>Programa / Facultad</th>
                                    <th>Semestre</th>
                                    <th>Contacto</th>
                                    <th>Tipo / Fecha</th>
                                    <th>Criterios</th>
                                    <th>Puntos</th>
                                </tr>
                            </thead>

                            <tbody>

                                {estudiantesVisibles.map((estudiante) => (

                                    <tr key={estudiante.id_participacion}>

                                        <td>
                                            <div className="inscritos-nombre">
                                                {estudiante.nombre_estudiante}
                                            </div>
                                            <div className="inscritos-sub">
                                                Código: {estudiante.codigo_estudiante}
                                            </div>
                                        </td>

                                        <td>
                                            <div>
                                                {estudiante.programa_estudiante}
                                            </div>
                                            <div className="inscritos-sub">
                                                {estudiante.facultad_estudiante}
                                            </div>
                                        </td>

                                        <td>
                                            {estudiante.semestre_estudiante || "N/A"}
                                        </td>

                                        <td>
                                            <a
                                                className="inscritos-correo"
                                                href={`mailto:${estudiante.correo_estudiante}`}
                                                title={estudiante.correo_estudiante}
                                            >
                                                {estudiante.correo_estudiante}
                                            </a>
                                        </td>

                                        <td>
                                            <div>
                                                {estudiante.tipo_participacion}
                                            </div>
                                            <div className="inscritos-sub">
                                                {formatearFecha(estudiante.fecha_participacion)}
                                            </div>
                                        </td>

                                        <td title={estudiante.criterios}>
                                            {estudiante.criterios || "—"}
                                        </td>

                                        <td>
                                            <span
                                                className="inscritos-puntos"
                                                title={
                                                    `Actividad: ${estudiante.puntos_actividad} · ` +
                                                    `Tipo: ${estudiante.puntos_tipo} · ` +
                                                    `Criterios: ${estudiante.puntos_criterio}`
                                                }
                                            >
                                                {estudiante.puntos_totales} pts
                                            </span>
                                        </td>

                                    </tr>

                                ))}

                            </tbody>

                        </table>

                    </div>

                    {estudiantes.length > INSCRITOS_POR_PAGINA && (

                        <div className="inscritos-paginacion">

                            <button
                                type="button"
                                className="inscritos-pagina-btn"
                                onClick={() =>
                                    setPagina(paginaActual - 1)
                                }
                                disabled={paginaActual === 1}
                                title="Página anterior"
                            >
                                <i className="fa-solid fa-chevron-left"></i>
                                Anterior
                            </button>

                            <span className="inscritos-pagina-info">
                                Página <strong>{paginaActual}</strong> de{" "}
                                <strong>{totalPaginas}</strong>
                                {" · "}
                                {estudiantes.length} inscritos
                            </span>

                            <button
                                type="button"
                                className="inscritos-pagina-btn"
                                onClick={() =>
                                    setPagina(paginaActual + 1)
                                }
                                disabled={paginaActual === totalPaginas}
                                title="Página siguiente"
                            >
                                Siguiente
                                <i className="fa-solid fa-chevron-right"></i>
                            </button>

                        </div>

                    )}

                    </>

                )}

            </section>

        </section>

    );
};

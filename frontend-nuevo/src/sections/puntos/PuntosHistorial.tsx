import { LimpiarFiltrosButton } from "../../components/LimpiarFiltrosButton";

type Props = {
    participaciones: any[];
    totalPuntos: number;
    totalDescontados: number;
    fechaInicio: string;
    setFechaInicio: (value: string) => void;

    fechaFin: string;
    setFechaFin: (value: string) => void;
};

export const PuntosHistorial = ({ participaciones, totalPuntos, totalDescontados, fechaInicio, setFechaInicio, fechaFin, setFechaFin }: Props) => {

    const hayFiltros = !!(fechaInicio || fechaFin);

    const limpiarFiltros = () => {
        setFechaInicio("");
        setFechaFin("");
    };

    const participacionesFiltradas = participaciones.filter((p) => {
        console.log("PARTICIPACIONES RECIBIDAS:", participaciones);

        const fecha = p.fecha_participacion?.split("T")[0];

        return (
            (!fechaInicio || fecha >= fechaInicio) &&
            (!fechaFin || fecha <= fechaFin)
        );
    });


    return (
        <div className="panel-tabla">

            <header className="card-header">
                <i className="fa-solid fa-clock-rotate-left icon-blue"></i>
                <h3>Participaciones</h3>
            </header>
            
            <section className="puntos-resumen">

                <div className="puntos-resumen-item">
                    <span>Total puntos</span>
                    <strong>{totalPuntos}</strong>
                </div>

                <div className="puntos-resumen-item puntos-descontados">
                    <span>Puntos descontados</span>
                    <strong>{totalDescontados}</strong>
                </div>

            </section>

            <section className="search-bar-container">
                <div className="search-wrapper">

                    <div className="date-field">
                        <label>Desde</label>

                        <input
                            type="date"
                            value={fechaInicio}
                            onChange={(e) => {
                                const nuevaFecha = e.target.value;
                                setFechaInicio(nuevaFecha);

                                if(fechaFin && fechaInicio < nuevaFecha){
                                    setFechaFin("");
                                }
                            }}
                        />
                    </div>

                    <div className="date-field">
                        <label>Hasta</label>

                        <input
                            type="date"
                            value={fechaFin}
                            min={fechaInicio}
                            onChange={(e) => setFechaFin(e.target.value)}
                        />
                    </div>

                </div>

            </section>

            <LimpiarFiltrosButton
                onLimpiar={limpiarFiltros}
                disabled={!hayFiltros}
                flotante
            />

            <div className="tabla-scroll">

                <table className="tabla-puntos">

                    <thead>
                        <tr>
                            <th>Actividad</th>
                            <th>Criterio</th>
                            <th>Tipo</th>
                            <th>Puntos</th>
                            <th>Fecha</th>
                        </tr>
                    </thead>

                    <tbody>
                        {participacionesFiltradas.length === 0 ? (
                            <tr className="fila-sin-registros">
                                <td colSpan={5}>
                                    No hay participaciones registradas
                                </td>
                            </tr>
                        ) : (
                            participacionesFiltradas.map((p:any, index:number) => {
                                console.log("PARTICIPACIÓN:", p);
                                const fecha =
                                    p.fecha_participacion
                                        ? p.fecha_participacion
                                            .split("T")[0]
                                        : "-";
                                return(
                                    <tr key={p.id_participacion ?? index}>
                                        <td>{p.nombre_actividad}</td>
                                        <td>{p.nombre_criterio}</td>
                                        <td>{p.tipo_participacion}</td>
                                        <td>{p.puntos_totales}</td>
                                        <td className="texto-gris">{fecha}</td>
                                    </tr>
                                );
                            })
                        )}     

                    </tbody>

                </table>

            </div>

        </div>
    );
};
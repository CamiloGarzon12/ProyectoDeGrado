import { type Area } from "../../interfaces/Area";

interface Props {
    fechaDesde: string;
    fechaHasta: string;
    setFechaDesde: (v: string) => void;
    setFechaHasta: (v: string) => void;

    filtroArea: string;
    setFiltroArea: (v: string) => void;

    busquedaActividad: string;
    setBusquedaActividad: (v: string) => void;

    areas: Area[];
}

export const ReporteFiltros = ({
    fechaDesde,
    fechaHasta,
    setFechaDesde,
    setFechaHasta,
    filtroArea,
    setFiltroArea,
    busquedaActividad,
    setBusquedaActividad,
    areas
}: Props) => {
    return (
        <section className="reporte-card">

            <div className="card-header">
                <h3>Filtros</h3>
            </div>

            <div className="date-filters">

                <div className="date-box">
                    <label>Desde</label>
                    <input
                        type="date"
                        value={fechaDesde}
                        onChange={(e) => setFechaDesde(e.target.value)}
                    />
                </div>

                <div className="date-box">
                    <label>Hasta</label>
                    <input
                        type="date"
                        value={fechaHasta}
                        onChange={(e) => setFechaHasta(e.target.value)}
                    />
                </div>
            </div>

            <div className="filter-group">
                <span className="filter-title">Áreas</span>

                <div className="filtros-scroll">

                    <button
                        className={filtroArea === "Todas" ? "filter-card active" : "filter-card"}
                        onClick={() => setFiltroArea("Todas")}
                    >
                        Todas
                    </button>

                    {areas.map(area => (
                        <button
                            key={area.id_area}
                            className={filtroArea === area.nombre_area ? "filter-card active" : "filter-card"}
                            onClick={() => setFiltroArea(area.nombre_area)}
                        >
                            {area.nombre_area}
                        </button>
                    ))}
                </div>
            </div>

            <input
                type="text"
                placeholder="Buscar actividad..."
                value={busquedaActividad}
                onChange={(e) => setBusquedaActividad(e.target.value)}
                className="student-search"
            />
        </section>
    );
};
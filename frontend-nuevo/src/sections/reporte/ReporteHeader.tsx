interface Props {
    totalActividades: number;
    totalParticipaciones: number;
    totalAreas: number;
    promedio: number;
}

export const ReporteHeader = ({
    totalActividades,
    totalParticipaciones,
    totalAreas,
    promedio
}: Props) => {
    return (
        <>
            <header className="view-header">

            <div className="titles">

                <h2 className="main-title">

                    Gestione Redenciones

                </h2>

                <p className="sub-title">

                    Administre las redenciones de los estudiantes.

                </p>

            </div>

            
        </header>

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
                    <strong>{totalAreas}</strong>
                </div>

                <div className="summary-card">
                    <div>Promedio</div>
                    <strong>{promedio}</strong>
                </div>
            </section>
        </>
    );
};
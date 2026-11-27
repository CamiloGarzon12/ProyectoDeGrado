interface Props {
    areaMasActiva: any;
}

export const DashboardAreaActiva = ({
    areaMasActiva
}: Props) => {

    return (

        <section className="dashboard-panel">

            <div className="panel-header">

                <h3>
                    Área Más Activa
                </h3>

            </div>

            <div className="area-dashboard-card">

                <div className="area-top">

                    <div className="area-icon-dashboard">

                        <i className="fa-solid fa-chart-line"></i>

                    </div>

                    <div>

                        <h2>
                            {areaMasActiva?.nombre_area || "Sin datos"}
                        </h2>

                        <p>
                            Área con más movimiento dentro del sistema
                        </p>

                    </div>

                </div>

                <div className="area-stats">

                    <div className="mini-stat">

                        <span>
                            Participaciones
                        </span>

                        <strong>
                            {areaMasActiva?.total_participaciones || 0}
                        </strong>

                    </div>

                </div>

            </div>

        </section>
    );
};
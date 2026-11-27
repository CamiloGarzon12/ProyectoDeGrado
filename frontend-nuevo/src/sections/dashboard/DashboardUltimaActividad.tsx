interface Props {
    ultimaActividad: any;
}

export const DashboardUltimaActividad = ({
    ultimaActividad
}: Props) => {

    return (

        <section className="dashboard-panel">

            <div className="panel-header">

                <h3>
                    Última Actividad Registrada
                </h3>

            </div>

            <div className="actividad-dashboard-card">

                <div className="actividad-content">

                    <h2>
                        {ultimaActividad?.nombre_actividad || "Sin actividad"}
                    </h2>

                    <div className="actividad-tags">

                        <span>

                            <i className="fa-solid fa-layer-group"></i>

                            {ultimaActividad?.nombre_area || "Sin área"}

                        </span>

                        <span>

                            <i className="fa-solid fa-location-dot"></i>

                            {ultimaActividad?.localizacion_actividad || "Sin ubicación"}

                        </span>

                        <span>

                            <i className="fa-solid fa-clock"></i>

                            {
                                ultimaActividad?.fecha_actividad
                                    ?.split("T")[0]
                            }

                        </span>

                    </div>

                </div>

            </div>

        </section>
    );
};
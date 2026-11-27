import { useDashboard } from "../hooks/useDashboard";

import { DashboardHeader }
    from "../sections/dashboard/DashboardHeader";

import { DashboardSummary }
    from "../sections/dashboard/DashboardSummary";

import { DashboardRanking }
    from "../sections/dashboard/DashboardRanking";

import { DashboardAreaActiva }
    from "../sections/dashboard/DashboardAreaActiva";

import { DashboardProductos }
    from "../sections/dashboard/DashboardProductos";

import { DashboardUltimaActividad }
    from "../sections/dashboard/DashboardUltimaActividad";

import "../assets/css/dashboard.css";

const Dashboard = () => {

    const {
        resumen,
        topEstudiantes,
        areaMasActiva,
        productosMasRedimidos,
        ultimaActividad,
        loading
    } = useDashboard();

    if (loading) {

        return (
            <section className="view-container">
                <div className="dashboard-container">
                    <p>Cargando dashboard...</p>
                </div>
            </section>
        );
    }

    return (

        <section className="view-container">

            <div className="dashboard-container">

                <DashboardHeader />

                <DashboardSummary
                    resumen={resumen}
                />

                <section className="dashboard-grid">

                    <DashboardRanking
                        topEstudiantes={topEstudiantes}
                    />

                    <DashboardAreaActiva
                        areaMasActiva={areaMasActiva}
                    />

                    <DashboardProductos
                        productosMasRedimidos={productosMasRedimidos}
                    />

                    <DashboardUltimaActividad
                        ultimaActividad={ultimaActividad}
                    />

                </section>

            </div>

        </section>
    );
};

export default Dashboard;
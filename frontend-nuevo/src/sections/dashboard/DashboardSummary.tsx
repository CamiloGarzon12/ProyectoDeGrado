import DashboardRow from "../../components/DashboardRow";

interface Props {
    resumen: any;
}

export const DashboardSummary = ({
    resumen
}: Props) => {

    return (

        <section className="dashboard-summary-grid">

            <DashboardRow
                titulo="Actividades"
                valor={resumen?.total_actividades || 0}
            />

            <DashboardRow
                titulo="Participantes"
                valor={resumen?.total_participantes || 0}
            />

            <DashboardRow
                titulo="Participaciones"
                valor={resumen?.total_participaciones || 0}
            />

           

        </section>
    );
};
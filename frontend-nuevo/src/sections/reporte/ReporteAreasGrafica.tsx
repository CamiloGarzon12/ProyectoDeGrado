import {
    Chart as ChartJS,
    ArcElement,
    Tooltip,
    Legend,
} from "chart.js";

import { Doughnut } from "react-chartjs-2";
import ChartDataLabels from "chartjs-plugin-datalabels";
import { type ChartOptions } from "chart.js";
import { type ReporteArea } from "../../interfaces/Reporte";

ChartJS.register(
    ArcElement,
    Tooltip,
    Legend,
    ChartDataLabels
);

interface Props {

    metricas: ReporteArea[];
    filtros?: React.ReactNode;

}

export const ReporteAreasGrafica = ({
    metricas,
    filtros
}: Props) => {

    const data = {

        labels: metricas.map(
            a => a.nombre_area
        ),

        datasets: [

            {

                data: metricas.map(
                    a => a.total_estudiantes
                ),

                backgroundColor: [

                    "#2563eb",
                    "#06b6d4",
                    "#14b8a6",
                    "#22c55e",
                    "#f59e0b",
                    "#ef4444",
                    "#8b5cf6"

                ],

                borderWidth: 2,

                borderColor: "#ffffff"

            }

        ]

    };

    const options: ChartOptions<"doughnut"> = {
        responsive: true,
        plugins: {
            legend: {
                position: "bottom" as const
            },

            tooltip: {
                callbacks: {
                    title: (context) => context[0].label,

                    label: (context) =>
                        `${context.raw} participantes`
                }
            },

            datalabels: {
                color: "#fff",
                font: {
                    weight: "bold" as const,
                    size: 15
                },

                formatter: (value: number) => `${value}`,
                textAlign: "center"
            }
        },
    };

    return (

        <section className="reporte-card">

            <div className="card-header">

                <h3>
                    Participantes por Área
                </h3>

            </div>

            {filtros && (
                <div className="reporte-filtros">
                    {filtros}
                </div>
            )}

            <Doughnut
                data={data}
                options={options}
                
            />

        </section>

    );

};
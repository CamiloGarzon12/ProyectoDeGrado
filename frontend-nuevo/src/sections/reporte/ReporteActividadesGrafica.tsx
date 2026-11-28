import { type Actividad } from "../../interfaces/Actividad";
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    Tooltip,
    Legend
} from "chart.js";

import { Bar } from "react-chartjs-2";
import ChartDataLabels from "chartjs-plugin-datalabels";
import { type ChartOptions } from "chart.js";

ChartJS.register(
    CategoryScale,
    LinearScale,
    BarElement,
    Tooltip,
    Legend,
    ChartDataLabels
);

interface Props {
    actividades: (Actividad & { inscritos: number })[];
    filtros?: React.ReactNode;
}

export const ReporteActividadesGrafica = ({
    actividades,
    filtros
}: Props) => {

   const data = {

        labels: actividades.map(
            a => a.nombre_actividad
        ),

        datasets: [
            {
                label: "Inscritos",
                data: actividades.map(a => a.inscritos),
                
                backgroundColor: [
                    "#2563eb",
                    "#3b82f6",
                    "#06b6d4",
                    "#14b8a6",
                    "#22c55e",
                    "#f59e0b",
                    "#ef4444"
                ],
                borderSkipped: false,
                barThickness: 28,
                borderRadius: 12,
                maxBarThickness: 32
            }

        ]

    };

    const options: ChartOptions<"bar"> = {
        responsive: true,
        indexAxis: "y" as const,
        layout: {
            padding: {
                left: 15,
                right: 25,
                top: 10,
                bottom: 10
            }
        },
        plugins: {
            legend: {
                display: false
            },

            tooltip: {
                callbacks: {
                    label: (context: any) =>
                        `${context.raw} participantes`
                }
            },

            datalabels: {
                anchor: "end",
                align: "end",
                offset: 8,
                color: "#1e293b",
                font: {
                    weight: "bold",
                    size: 13
                },
                formatter: (value: number) => value
            }
        },
        scales: {
            x: {
                beginAtZero: true,
                ticks: {
                    display: false
                },
                border: {
                    display: false
                },
                grid: {
                    display: false
                }
            },
            y: {
                grid: {
                    display: false
                }
            }
        }
    };

    return (

        <section className="reporte-card">

            <div className="card-header">

                <h3>
                    Actividades más populares
                </h3>

            </div>

            {filtros && (
                <div className="reporte-filtros">
                    {filtros}
                </div>
            )}

            <Bar
                data={data}
                options={options}
            />

        </section>

    );

};
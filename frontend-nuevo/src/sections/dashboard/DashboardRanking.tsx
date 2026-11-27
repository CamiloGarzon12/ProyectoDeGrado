import { useState } from "react";
interface Props {
    topEstudiantes: any[];
}

export const DashboardRanking = ({
    topEstudiantes
}: Props) => {

    const [mostrarMas, setMostrarMas] = useState(false);

    return (

        <section className="dashboard-panel">

            <div className="panel-header">

                <h3>
                    Ranking Estudiantes
                </h3>

            </div>

            <div className="ranking-container">

                {topEstudiantes
                    .slice(0, 3)
                    .map((estudiante, index) => (

                    <div
                        key={estudiante.id_estudiante}
                        className={`ranking-card ranking-${index + 1}`}
                    >

                        <div className="ranking-left">

                            <div
                                className={`ranking-position 
                                    ${index === 0 ? "rank-radiant" : ""}
                                    ${index === 1 ? "rank-inmortal" : ""}
                                    ${index === 2 ? "rank-diamond" : ""}
                                `}
                            >

                                {index === 0 && "Radiant"}
                                {index === 1 && "Inmortal"}
                                {index === 2 && "Diamond"}

                                {index > 2 && (

                                    <span>
                                        #{index + 1}
                                    </span>

                                )}

                            </div>

                            <div className="ranking-info">

                                <strong>
                                    {estudiante.nombre_estudiante}
                                </strong>

                                <span>
                                    {estudiante.programa_estudiante}
                                </span>

                            </div>

                        </div>

                        <div className="ranking-points">

                            {estudiante.puntos_acumulados}
                            <small> pts</small>

                        </div>

                    </div>

                ))}

                <p
                    className="ranking-ver-mas"
                    onClick={() => setMostrarMas(!mostrarMas)}
                >
                    {mostrarMas ? "Ver menos" : "Ver más"}
                </p>

                {
                mostrarMas && (

                    <div className="ranking-resto">

                        {topEstudiantes
                            .slice(3, 100)
                            .map((estudiante, index) => (

                            <div
                                key={estudiante.id_estudiante}
                                className="ranking-card"
                            >

                                <div className="ranking-left">

                                    <div className="ranking-position">

                                        <span className= "ranking-resto-position">
                                            #{index + 4}
                                        </span>

                                    </div>

                                    <div className="ranking-info">

                                        <strong>
                                            {estudiante.nombre_estudiante}
                                        </strong>

                                        <span>
                                            {estudiante.programa_estudiante}
                                        </span>

                                    </div>

                                </div>

                                <div className="ranking-points">

                                    {estudiante.puntos_acumulados}
                                    <small> pts</small>

                                </div>

                            </div>

                        ))}

                    </div>

                )}

            </div>

        </section>

    );
};
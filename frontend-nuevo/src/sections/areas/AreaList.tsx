import { AreaRow } from "../../components/AreaRow";

interface Props {
    areas: any[];
}

export const AreaList = ({
    areas
}: Props) => {

    return (

        <div className="card table-card">

            <div className="card-header">

                <h3>

                    <i className="fa-solid fa-circle-dot"></i>

                    {" "}Listado de Áreas Estratégicas

                </h3>

            </div>

            <div className="table-responsive">

                <table className="data-table areas-table">

                    <thead>

                        <tr>

                            <th>
                                Nombre del Área
                            </th>

                            <th>
                                Objetivo
                            </th>

                        </tr>

                    </thead>

                    <tbody>

                        {areas.map((area, index) => (

                            <AreaRow
                                key={area.id_area || index}
                                area={area}
                            />

                        ))}

                    </tbody>

                </table>

            </div>

        </div>
    );
};
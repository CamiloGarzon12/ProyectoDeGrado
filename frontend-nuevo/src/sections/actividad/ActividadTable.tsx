import { ActividadRow } from "../../components/ActividadRow";
import { type Actividad } from "../../interfaces/Actividad";

interface Props {
    actividades: Actividad[];
    onEdit: (actividad: Actividad) => void;
    onDelete: (id: number) => void;
    onVerEstudiantes: (actividad: Actividad) => void;
    mensajeVacio?: string;
}

export const ActividadTable = ({
    actividades,
    onEdit,
    onDelete,
    onVerEstudiantes,
    mensajeVacio
}: Props) => {

    return (

        <div className="actividades-table-wrapper">

            <table className="actividades-table">

                <thead>

                    <tr>
                        <th>Actividad</th>
                        <th>Fecha</th>
                        <th>Área</th>
                        <th>Localización</th>
                        <th>Puntos</th>
                        <th>Cupos</th>
                        <th>Acciones</th>
                    </tr>

                </thead>

                <tbody>

                    {actividades.length === 0 ? (

                        <tr>
                            <td
                                colSpan={7}
                                className="actividades-empty"
                            >
                                {mensajeVacio || "No hay actividades para mostrar."}
                            </td>
                        </tr>

                    ) : actividades.map(act => (

                        <ActividadRow
                            key={act.id_actividad}
                            actividad={act}
                            onEdit={onEdit}
                            onDelete={onDelete}
                            onVerEstudiantes={onVerEstudiantes}
                        />

                    ))}

                </tbody>

            </table>

        </div>
    );
};
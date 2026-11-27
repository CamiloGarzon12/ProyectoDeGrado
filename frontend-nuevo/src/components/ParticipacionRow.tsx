import type { Participacion } from '../interfaces/Participacion';

interface Props {
    participacion: Participacion;
    onEdit: (part: Participacion) => void;
    onDelete: (id: number) => void;
}

export const ParticipacionRow = ({ participacion, onEdit, onDelete }: Props) => {

    const fechaFormateada = participacion.fecha_participacion
        ? participacion.fecha_participacion.split('T')[0]
        : 'Sin fecha';

    return (
        <tr>
            <td>
                <div className="cell-content">
                    <span className="estudiante-nombre">
                        {participacion.nombre_estudiante || 'N/A'}
                    </span>
                </div>
            </td>

            <td>
                <div className="cell-content">
                    {participacion.nombre_actividad || 'N/A'}
                </div>
            </td>

            <td>
                <div className="cell-content center">
                    <span className={`badge-tipo badge-${participacion.tipo_participacion.toLowerCase()}`}>
                        {participacion.tipo_participacion}
                    </span>
                </div>
            </td>

            <td>
                <div className="cell-content center">
                    {fechaFormateada}
                </div>
            </td>

            <td>
                <div className="cell-content center">
                    <button
                        className="btn-icon icon-edit"
                        onClick={() => onEdit(participacion)}
                        title="Editar participacion"
                    >
                        <i className="fa-solid fa-pen-to-square"></i>
                    </button>

                    <button
                        className="btn-icon icon-delete"
                        onClick={() => {
                            if (participacion.id_participacion ) 
                            {
                                onDelete(participacion.id_participacion);
                            }
                        }}
                        title="Eliminar participacion"
                    >

                        <i className="fa-solid fa-trash-can"></i>
                    </button>
                </div>
            </td>

        </tr>
    );
};
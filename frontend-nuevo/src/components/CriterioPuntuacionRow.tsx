import type { CriterioPuntuacion } from '../interfaces/CriterioPuntuacion';

interface Props {

    criterio: CriterioPuntuacion;

    onEdit: (
        crit: CriterioPuntuacion
    ) => void;

    onDelete: (
        id: number
    ) => void;
}

export const CriterioPuntuacionRow = ({
    criterio,
    onEdit,
    onDelete
}: Props) => {

    function handleDeleteClick() {

        if (criterio.id_criterio !== undefined) {

            onDelete(
                criterio.id_criterio
            );
        }
    }

    return (

        <tr className="cp-row-hover">

            {/* NOMBRE */}
            <td className="cell-nombre">

                {criterio.nombre}

            </td>

            {/* DESCRIPCIÓN */}
            <td className="cell-descripcion">

                {criterio.descripcion}

            </td>

            {/* PUNTOS */}
            <td style={{ textAlign: "center" }}>

                <span className="pill-puntos">

                    {criterio.puntos} PTS

                </span>

            </td>

            {/* ACCIONES */}
            <td
                style={{
                    textAlign: "center",
                    overflow: "visible"
                }}
            >

                <div className="cp-table-acciones">

                    {/* EDITAR */}
                    <button
                        className="btn-alumbrar edit"
                        onClick={() =>
                            onEdit(criterio)
                        }
                        title="Editar criterio"
                    >
                        <i className="fa-solid fa-pen-to-square"></i>
                    </button>

                    {/* ELIMINAR */}
                    <button
                        className="btn-alumbrar delete"
                        onClick={handleDeleteClick}
                        title="Eliminar criterio"
                    >
                        <i className="fa-solid fa-trash-can"></i>
                    </button>

                </div>

            </td>

        </tr>
    );
};
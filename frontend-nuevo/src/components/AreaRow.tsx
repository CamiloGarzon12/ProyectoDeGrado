import type { Area } from '../interfaces/Area'; 

interface Props {
    area: Area;
}

export const AreaRow = ({ area }: Props) => {
    return (
        <tr>
            {/* Columna de Nombre */}
            <td className="cell-nombre">
                {area.nombre_area}
            </td>

            {/* Columna de Descripción */}
            <td className="cell-objetivo">
                {area.descripcion_area}
            </td>
        </tr>
    );
};
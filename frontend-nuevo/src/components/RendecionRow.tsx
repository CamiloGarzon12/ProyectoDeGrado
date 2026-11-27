// src/components/RedencionRow.tsx
import { type Redencion } from "../interfaces/Rendencion";

interface Props {
    redencion: Redencion;
}

export const RedencionRow = ({ redencion }: Props) => {
    return (
        <tr>
            <td>
                <div className="estudiante-nombre">{redencion.nombre_estudiante}</div>
              
            </td>
            
            <td>
            
                    {redencion.nombre_producto_redimido}
       
            </td>

            <td className="center">
                -{redencion.puntos_usados}
            </td>

            <td className="center">
                {new Date(redencion.fecha_redencion as any).toLocaleDateString('es-ES')}
            </td>

            <td className="center">
                <span className="badge-tipo badge-participante">
                    {redencion.estado_redencion || "Completado"}
                </span>
            </td>
        </tr>
    );
};
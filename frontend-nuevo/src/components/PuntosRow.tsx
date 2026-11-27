import { type Punto } from "../interfaces/Punto";

interface Props {
    puntos: Punto[];
}

export const PuntosRow = ({ puntos }: Props) => {
    const extraerActividad = (texto: string) => {
        if (!texto) return "-";
        return texto.split("|")[0]?.trim() || "-";
    };

    const extraerCriterio = (texto: string) => {
        if (!texto) return "-";
        return texto.split("|")[1]?.trim() || "-";
    };

    return (
        <tbody>

            {
                puntos.map((punto, index) => (
                    <tr key={index}>
                        <td className="td-estudiante">
                            <span className="nombre-estudiante">
                                {punto.nombre_estudiante}
                            </span>
                        </td>
                        <td>
                            {extraerActividad(punto.descripcion_accion)}
                        </td>
                        <td>
                            {extraerCriterio(punto.descripcion_accion)}
                        </td>
                        <td>
                            +{punto.puntos_obtenidos}
                        </td>
                        <td>
                            {
                                new Date(
                                    punto.fecha_historial
                                ).toLocaleDateString()
                            }
                        </td>
                    </tr>
                ))
            }
        </tbody>

    );
};
interface Props {
    item: {
        nombre: string;
        actividades: number;
        estudiantes: number;
    };
}

export const ReporteRow = ({ item }: Props) => (
    <tr>
        <td>{item.nombre}</td>
        <td><div className="actividad-cell-center">{item.actividades}</div></td>
        <td><div className="actividad-cell-center">{item.estudiantes}</div></td>
        <td>
            <button className="actividad-btn-icon edit" title="Ver detalle">
                <i className="fa-solid fa-chart-line"></i>
            </button>
        </td>
    </tr>
);
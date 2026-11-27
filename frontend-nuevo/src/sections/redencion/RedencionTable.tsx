interface Props {
    redenciones: any[];
    filtroEstudiante: string;
    fechaInicio: string;
    fechaFin: string;
}

export const RedencionTable = ({
    redenciones,
    filtroEstudiante,
    fechaInicio,
    fechaFin
}: Props) => {

    const redencionesFiltradas = redenciones.filter((redencion) => {

        const texto = filtroEstudiante.toLowerCase();

        const coincideBusqueda =
            redencion.nombre_estudiante.toLowerCase().includes(texto) ||
            String(redencion.codigo_estudiante).toLowerCase().includes(texto);

        const fecha = redencion.fecha_redencion
            ? redencion.fecha_redencion.split("T")[0]
            : "";

        const cumpleInicio = !fechaInicio || fecha >= fechaInicio;
        const cumpleFin = !fechaFin || fecha <= fechaFin;

        return coincideBusqueda && cumpleInicio && cumpleFin;
    });

    return (

        <table className="rd-table">
            <thead>
                <tr>

                    <th>Estudiante</th>
                    <th>Producto</th>
                    <th className="text-center">Puntos antes</th>
                    <th className="text-center">Puntos usados</th>
                    <th className="text-center">Puntos despues</th>
                    <th className="text-center">Fecha</th>
                    <th className="text-center">Estado</th>

                </tr>

            </thead>

            <tbody>

                {filtroEstudiante.trim() === "" ? (

                    <tr>

                        <td
                            colSpan={7}
                            className="rd-empty-state"
                        >
                            Ingrese un criterio de búsqueda para comenzar...

                        </td>

                    </tr>

                ) : redencionesFiltradas.length === 0 ? (

                    <tr>
                        <td
                            colSpan={7}
                            className="rd-empty-state"
                        >
                            No se encontraron resultados

                        </td>

                    </tr>

                ) : (

                    redencionesFiltradas.map((r) => (

                        <tr key={r.id_redencion}>

                            <td>
                                {r.nombre_estudiante}
                            </td>

                            <td>
                                {r.nombre_producto_redimido || r.nombre_producto || "---"}
                            </td>

                            <td className="text-center">
                                {r.puntos_antes ?? "---"}
                            </td>

                            <td className="text-center">

                                <span className="puntos-negativos">

                                    -{r.puntos_usados}

                                </span>

                            </td>

                            <td className="text-center">
                                {r.puntos_despues ?? "---"}
                            </td>

                            <td className="text-center">

                                {
                                    r.fecha_redencion
                                        ? new Date(r.fecha_redencion).toLocaleDateString('es-ES')
                                        : '---'
                                }

                            </td>

                            <td className="text-center">

                                <span className="status-badge">

                                    {
                                        r.estado_redencion
                                        || "ENTREGADO"
                                    }

                                </span>

                            </td>

                        </tr>

                    ))

                )}

            </tbody>

        </table>
    );
};
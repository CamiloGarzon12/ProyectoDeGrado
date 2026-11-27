import { API_URL } from "../../constans/api";
interface Props {
    productosMasRedimidos: any[];
}

export const DashboardProductos = ({
    productosMasRedimidos
}: Props) => {

    return (

        <section className="dashboard-panel">

            <div className="panel-header">

                <h3>
                    Productos Más Redimidos
                </h3>

            </div>

            <div className="productos-grid">

                {productosMasRedimidos
                    .slice(0, 2)
                    .map(producto => (

                    <div
                        key={producto.nombre_producto}
                        className="producto-dashboard-card"
                    >

                        <img
                            src={`${API_URL}/uploads/${producto.imagen_producto}`}
                            alt={producto.nombre_producto}
                            className="producto-dashboard-img"
                        />

                        <div className="producto-dashboard-info">

                            <span>
                                {producto.nombre_producto}
                            </span>

                            <br />

                            <strong>
                                {producto.total_redenciones} redenciones
                            </strong>

                        </div>

                    </div>

                ))}

            </div>

        </section>
    );
};
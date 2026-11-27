import { API_URL } from "../constans/api";
import { type Producto } from "../interfaces/Producto";

interface Props {
    producto: Producto;
    onEdit: (producto: Producto) => void;
    onDelete: (id: number) => void;
}

export const ProductoRow = ({
    producto,
    onEdit,
    onDelete
}: Props) => {

    return (

        <div className="producto-card">
           <div className="producto-img">

    {
        producto.imagen_producto? (

            <img
                src={`${API_URL}/uploads/${producto.imagen_producto}`}
                alt={producto.nombre_producto}
                className="producto-imagen"
            />

        ) : (

            <i className="fa-solid fa-box-open"></i>
        )
    }

</div>

            <h3 className="producto-titulo">
                {producto.nombre_producto}
            </h3>

            <p className="producto-desc">
                {
                    producto.descripcion_producto
                }

            </p>

            <div className="producto-stats">
                <div>
                    Valor en Puntos
                    <br />
                    <span className="stat-valor">
                        {
                            producto.puntos_requeridos
                        }
                    </span>
                </div>

                <div style={{ textAlign: "right" }}>
                    Stock
                    <br />
                    <span className="stat-stock">
                        {
                            producto.stock_producto
                        }
                    </span>
                </div>
            </div>

            <div className="producto-actions">
                <button
                    className="btn-editar"
                    onClick={() => onEdit(producto)}
                    title="Editar Producto"
                    >
                    
                    <i className="fa-regular fa-pen-to-square"></i>
                    Editar
                </button>

                <button
                    className="btn-eliminar"
                    onClick={() => {

                        if (producto.id_producto ) 
                        {
                            onDelete(producto.id_producto);
                        }
                    }}
                    title="Eliminar Producto"
                >
                    <i className="fa-regular fa-trash-can"></i>

                </button>
            </div>
        </div>
    );
};
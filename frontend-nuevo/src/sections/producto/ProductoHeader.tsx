interface Props {
    onNuevoProducto: () => void;
}

export const ProductoHeader = ({
    onNuevoProducto
}: Props) => {

    return (

        <header className="view-header">

            <div className="titles">

                <h2 className="main-title">
                    Productos
                </h2>

                <p className="sub-title">

                    Gestione los productos y beneficios disponibles para redención

                </p>

            </div>

            <button
                className="btn btn-primary"
                onClick={onNuevoProducto}
            >

                <i className="fa-solid fa-plus"></i>

                Nuevo Producto

            </button>

        </header>
    );
};
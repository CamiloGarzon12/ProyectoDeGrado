import { ProductoRow } from "../../components/ProductoRow";

interface Props {
    productos: any[];
    onEdit: (producto: any) => void;
    onDelete: (id: number) => void;

    busqueda: string;
    setBusqueda: (value: string) => void;
}

export const ProductoCatalogo = ({
    productos,
    busqueda,
    setBusqueda,
    onEdit,
    onDelete
}: Props) => {

    return (

        <section className="table-card">

            <header className="card-header">
                
                <i className="fa-solid fa-bag-shopping icon-blue"></i>

                <h3>
                    Catálogo Institucional
                </h3>

            </header>

                <section className="search-bar-container">

                    <div className="search-wrapper">

                        <div className="search-field">

                            <label>Buscar</label>

                            <div className="input-with-icon">

                                <i className="fa-solid fa-magnifying-glass search-icon"></i>

                                <input
                                    type="text"
                                    placeholder="Buscar por nombre..."
                                    value={busqueda}
                                    onChange={(e) => setBusqueda(e.target.value)}
                                />

                            </div>

                        </div>

                    </div>

                </section>

            <section className="catalogo-grid">

                {
                    productos.length === 0
                        ? (<div className="productos-vacios">No hay productos</div>)
                        : productos.map((prod) => (

                            <ProductoRow
                                key={prod.id_producto}
                                producto={prod}
                                onEdit={onEdit}
                                onDelete={onDelete}
                            />

                        ))
                }

            </section>

        </section>
    );
};
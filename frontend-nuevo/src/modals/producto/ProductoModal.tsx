import { API_URL } from "../../constans/api";
import { type Producto } from "../../interfaces/Producto";
import { parsearNumeroInput } from "../../utils/numeros/numeroInput";

interface Props {

    showCrear: boolean;
    showEditar: boolean;

    formData: Producto;

    errors: Record<string, string>;

    onClose: () => void;

    onSubmit: (
        e: React.FormEvent
    ) => void;

    setFormData: React.Dispatch<
        React.SetStateAction<Producto>
    >;
}

export const ProductoModal = ({
    showCrear,
    showEditar,
    formData,
    errors,
    onClose,
    onSubmit,
    setFormData
}: Props) => {

    if (!showCrear && !showEditar)
        return null;

    return (

        <section className="modal-overlay show-modal">

            <section className="modal-content">

                <button
                    className="btn-close-modal"
                    onClick={onClose}
                >

                    <i className="fa-solid fa-xmark"></i>

                </button>

                {/* noValidate: desactiva los mensajes nativos del navegador
                    ("debe ser mayor o igual a 0"). Todas las reglas las
                    valida validarProducto con nuestros propios textos. */}
                <form onSubmit={onSubmit} noValidate>

                    <header className="modal-header">

                        <h3>

                            {showCrear
                                ? "Nuevo Producto"
                                : "Editar Producto"}

                        </h3>

                        {showCrear && (

                            <p>
                                Añada un beneficio al catálogo institucional
                            </p>

                        )}

                    </header>

                    {Object.keys(errors).length > 0 && (

                        <div className="form-error-alert">

                            <i className="fa-solid fa-circle-exclamation"></i>

                            Faltan campos obligatorios por completar

                        </div>

                    )}

                    <section className="form-grid">

                        {/* NOMBRE */}

                        <div className="form-group full-width">

                            <label>
                                Nombre
                                <span className="required">*</span>
                            </label>

                            <input
                                value={formData.nombre_producto}
                                onChange={(e) =>
                                    setFormData({
                                        ...formData,
                                        nombre_producto: e.target.value
                                    })
                                }
                                className={
                                    errors.nombre_producto
                                        ? "input-error"
                                        : ""
                                }
                            />

                            {errors.nombre_producto && (

                                <small>
                                    {errors.nombre_producto}
                                </small>

                            )}

                        </div>

                        {/* PUNTOS */}

                        <div className="form-group">

                            <label>
                                Puntos
                                <span className="required">*</span>
                            </label>

                            <input
                                type="number"
                                min={1}
                                max={1000}
                                value={formData.puntos_requeridos}
                                onChange={(e) =>
                                    setFormData({
                                        ...formData,
                                        puntos_requeridos:
                                            parsearNumeroInput(
                                                e.target.value
                                            ) as number
                                    })
                                }
                                className={
                                    errors.puntos_requeridos
                                        ? "input-error"
                                        : ""
                                }
                            />

                            {errors.puntos_requeridos && (

                                <small>
                                    {errors.puntos_requeridos}
                                </small>

                            )}

                        </div>

                        {/* STOCK */}

                        <div className="form-group">

                            <label>
                                Stock
                                <span className="required">*</span>
                            </label>

                            <input
                                type="number"
                                min={1}
                                value={formData.stock_producto}
                                onChange={(e) =>
                                    setFormData({
                                        ...formData,
                                        stock_producto:
                                            parsearNumeroInput(
                                                e.target.value
                                            ) as number
                                    })
                                }
                                className={
                                    errors.stock_producto
                                        ? "input-error"
                                        : ""
                                }
                            />

                            {errors.stock_producto && (

                                <small>
                                    {errors.stock_producto}
                                </small>

                            )}

                        </div>

                        {/* DESCRIPCIÓN */}

                        <div className="form-group full-width">

                            <label>
                                Descripción
                                <span className="required">*</span>
                            </label>

                            <textarea
                                value={formData.descripcion_producto}
                                onChange={(e) =>
                                    setFormData({
                                        ...formData,
                                        descripcion_producto:
                                            e.target.value
                                    })
                                }
                                className={
                                    errors.descripcion_producto
                                        ? "input-error"
                                        : ""
                                }
                            />

                            {errors.descripcion_producto && (

                                <small>
                                    {errors.descripcion_producto}
                                </small>

                            )}

                        </div>

                               {/* IMAGEN */}

                        <div className="form-group full-width">

                            <label>
                                Imagen
                                {showCrear && (
                                    <span className="required">*</span>
                                )}
                            </label>

                            {/* PREVIEW */}

                            {
                                showEditar &&
                                formData.imagen_producto && (
                                    <div className="preview-container">

                                        <img
                                            src={
                                                formData.imagen_producto instanceof File
                                                    ? URL.createObjectURL(formData.imagen_producto)
                                                    : formData.imagen_producto
                                                        ? `${API_URL}/uploads/${formData.imagen_producto}` 
                                                        : ` `  
                                                         
                                            }
                                            alt={formData.nombre_producto}
                                            className="preview-editar"
                                        />

                                    </div>
                                )
                            }

                            <input
                                type="file"
                                accept="image/*"
                                onChange={(e) => {

                                    const file =
                                        e.target.files?.[0];

                                    if (file) {

                                        setFormData({
                                            ...formData,
                                            imagen_producto: file
                                        });
                                    }
                                }}
                                className={
                                    errors.imagen_producto
                                        ? "input-error"
                                        : ""
                                }
                            />

                            {errors.imagen_producto && (

                                <small>
                                    {errors.imagen_producto}
                                </small>

                            )}

                        </div>

                    </section>

                    <footer className="modal-footer">

                        <button
                            type="button"
                            className="btn-cancel"
                            onClick={onClose}
                        >

                            Cancelar

                        </button>

                        <button
                            type="submit"
                            className="btn-primary"
                        >

                            {showCrear
                                ? "Crear Producto"
                                : "Guardar"}

                        </button>

                    </footer>

                </form>

            </section>

        </section>
    );
};
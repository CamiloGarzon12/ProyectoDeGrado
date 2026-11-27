interface Props {

    isModalOpen: boolean;
    codigoBusqueda: string;
    setCodigoBusqueda: (value: string) => void;

    estudianteActual: any;
    productos: any[];

    formData: any;
    setFormData: React.Dispatch<React.SetStateAction<any>>;

    errors: Record<string, string>;
    setErrors: React.Dispatch<React.SetStateAction<Record<string, string>>>;

    hoy: string;
    onClose: () => void;
    onBuscar: () => void;
    onSubmit: ( e: React.FormEvent) => void;
}

export const RedencionModal = ({
    isModalOpen,
    codigoBusqueda,
    setCodigoBusqueda,
    estudianteActual,
    productos,
    formData,
    setFormData,
    errors,
    setErrors,
    hoy,
    onClose,
    onBuscar,
    onSubmit
}: Props) => {

    if (!isModalOpen)
        return null;

    return (

        <div className="rd-modal-overlay">
            <div className="rd-modal-content">
                <form onSubmit={onSubmit}>
                    <h3 className="rd-title-main">
                        Registrar Redención

                    </h3>

                    {Object.values(errors).some(error => error) && (
                        <div className="form-error-alert">
                            <i className="fa-solid fa-circle-exclamation"></i>
                            Faltan campos obligatorios por completar

                        </div>
                    )}

                    {/* CODIGO */}

                    <div
                        className="rd-form-group"
                        style={{ marginTop: '20px' }}
                    >

                        <label className="rd-form-label">

                            Código del Estudiante

                            <span className="required">*</span>

                        </label>

                        <div
                            style={{
                                display: 'flex',
                                gap: '10px'
                            }}
                        >

                            <input
                                type="text"
                                className={`rd-form-input ${
                                    errors.codigo
                                        ? "input-error"
                                        : ""
                                }`}
                                style={{ flex: 1 }}
                                value={codigoBusqueda}
                                onChange={(e) => {

                                    setCodigoBusqueda(
                                        e.target.value
                                    );

                                    setErrors(prev => ({
                                        ...prev,
                                        codigo: "",
                                        formulario: ""
                                    }));
                                }}
                                placeholder="Ingrese código..."
                            />

                            <button
                                type="button"
                                className="rd-btn rd-btn-search"
                                onClick={onBuscar}
                            >

                                <i className="fa-solid fa-magnifying-glass"></i>

                            </button>

                        </div>

                        {
                            errors.codigo && (

                                <span className="error-text">

                                    {errors.codigo}

                                </span>

                            )
                        }

                    </div>

                    {/* ESTUDIANTE */}

                    {
                        estudianteActual && (

                            <div className="rd-student-info-box">

                                <i className="fa-solid fa-circle-check fa-lg"></i>

                                <div>

                                    <strong>

                                        {
                                            estudianteActual.nombre_estudiante
                                        }

                                    </strong>

                                    <p
                                        style={{
                                            margin: 0,
                                            fontSize: '0.85rem'
                                        }}
                                    >

                                        {
                                            estudianteActual.puntos_acumulados
                                        }

                                        {" "} puntos disponibles

                                    </p>

                                </div>

                            </div>

                        )
                    }

                    {/* FECHA */}

                    <div className="rd-form-row">

                        <div className="rd-form-group">

                            <label className="rd-form-label">

                                Fecha

                            </label>

                            <input
                                type="date"
                                className="rd-form-input rd-input-readonly"
                                value={hoy}
                                readOnly
                            />

                        </div>

                        <div className="rd-form-group">

                            <label className="rd-form-label">

                                Estado

                            </label>

                            <input
                                type="text"
                                className="rd-form-input rd-input-readonly"
                                value="Entregado"
                                readOnly
                            />

                        </div>

                    </div>

                    {/* PRODUCTO */}

                    <div className="rd-form-group">

                        <label className="rd-form-label">

                            Producto Disponible

                            <span className="required">*</span>

                        </label>

                        <select
                            className={`rd-form-input ${
                                errors.producto
                                    ? "input-error"
                                    : ""
                            }`}
                            disabled={!estudianteActual}
                            value={formData.id_producto}
                            onChange={(e) => {

                                const id =
                                    Number(e.target.value);

                                const prod =
                                    productos.find(
                                        p =>
                                            p.id_producto === id
                                    );

                                setFormData({
                                    id_producto: id,
                                    puntos_usados:
                                        prod?.puntos_requeridos || 0
                                });

                                setErrors(prev => ({
                                    ...prev,
                                    producto: "",
                                    formulario: ""
                                }));
                            }}
                        >

                            <option value="">
                                Seleccione un regalo
                            </option>

                            {productos.map(p => (

                                <option
                                    key={p.id_producto}
                                    value={p.id_producto}
                                >

                                    {p.nombre_producto}

                                    {" "}

                                    ({p.puntos_requeridos} pts)

                                </option>

                            ))}

                        </select>

                    </div>

                    {/* PUNTOS */}

                    <div className="rd-form-group">

                        <label className="rd-form-label">

                            Puntos a Descontar

                        </label>

                        <input
                            type="text"
                            className={`rd-form-input rd-input-readonly puntos-negativos ${
                                errors.puntos
                                    ? "input-error"
                                    : ""
                            }`}
                            value={`-${formData.puntos_usados}`}
                            readOnly
                        />

                    </div>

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

                            Confirmar Redención

                        </button>

                    </footer>

                </form>

            </div>

        </div>
    );
};
interface Props {
    codigo: string;
    setCodigo: (value: string) => void;

    estudianteActual: any;

    errors: Record<string, string>;

    onBuscar: () => void;

    setErrors: React.Dispatch<React.SetStateAction<Record<string, string>>>;
}

export const PuntosFormulario = ({
    codigo,
    setCodigo,
    estudianteActual,
    errors,
    onBuscar,
    setErrors,
}: Props) => {

    return (
        <section className="panel-asignacion">

            <header className="card-header">
                <i className="fa-solid fa-plus-circle icon-blue"></i>
                <h3>Consultar participaciones</h3>
            </header>

            <form
                className="panel-formulario"
                onSubmit={(e) => {
                    e.preventDefault();
                    onBuscar();
                }}
            >

                {/* CODIGO */}
                <div className="form-group">

                    <label>
                        Código del Estudiante <span className="required">*</span>
                    </label>

                    <div className="search-container">

                        <input
                            type="text"
                            className={`form-control ${errors.codigo ? "input-error" : ""}`}
                            placeholder="Ingrese código..."
                            value={codigo}
                            onChange={(e) => {
                                setCodigo(e.target.value);

                                if (errors.codigo) {
                                    setErrors(prev => ({
                                        ...prev,
                                        codigo: ""
                                    }));
                                }
                            }}
                        />

                        <button
                            type="submit"
                            className="btn btn-search"
                            title="Buscar Estudiante"
                        >
                            <i className="fa-solid fa-magnifying-glass"></i>
                        </button>

                    </div>

                    {errors.codigo && (
                        <small className="error-text">
                            {errors.codigo}
                        </small>
                    )}
                </div>

                {/* ESTUDIANTE ENCONTRADO */}
                {estudianteActual && (
                    <div className="estudiante-box">
                        <strong>Estudiante:</strong>{" "}
                        {estudianteActual.nombre_estudiante}
                    </div>
                )}

            </form>
        </section>
    );
};
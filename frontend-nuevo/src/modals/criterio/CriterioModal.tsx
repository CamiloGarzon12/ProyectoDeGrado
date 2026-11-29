import { type CriterioPuntuacion } from "../../interfaces/CriterioPuntuacion";

interface Props {

    showCrear: boolean;
    showEditar: boolean;

    formData: Partial<CriterioPuntuacion>;
    errors: Record<string, string>;
    onClose: () => void;
    onSubmit: (e: React.FormEvent) => void;
    onInputChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
}

export const CriterioModal = ({
    showCrear,
    showEditar,
    formData,
    errors,
    onClose,
    onSubmit,
    onInputChange
}: Props) => {

    if (!showCrear && !showEditar) return null;

    return (
        <section className="modal-overlay show-modal">
            <section className="modal-content">
                <header className="modal-header">

                    <div>
                        <h3>
                            {showCrear ? "Nuevo Criterio" : "Editar Criterio"}
                        </h3>
                        <p>Ingrese los datos del criterio</p>
                    </div>

                    <button className="btn-close-modal" onClick={onClose}>
                        <i className="fa-solid fa-xmark"></i>
                    </button>

                </header>

                {/* noValidate: desactiva los mensajes nativos del navegador
                    ("debe ser mayor o igual a 0"). Todas las reglas las
                    valida la página con nuestros propios textos. */}
                <form onSubmit={onSubmit} noValidate>

                    {Object.keys(errors).length > 0 && (
                        <div className="form-error-alert">
                            <i className="fa-solid fa-circle-exclamation"></i>
                            Faltan campos obligatorios
                        </div>
                    )}

                    <div className="form-grid">

                        {/* NOMBRE */}
                        <div className="form-group">

                            <label>Nombre
                                <span className="required">*</span>
                            </label>

                            <input
                                type="text"
                                name="nombre"
                                value={formData.nombre || ""}
                                onChange={onInputChange}
                                maxLength={80}
                                className={`form-input ${
                                    errors.nombre ? "input-error" : ""
                                }`}
                            />

                            <small>
                                {(formData.nombre || "").length}/80
                            </small>

                            {errors.nombre && (
                                <span className="error-text">
                                    {errors.nombre}
                                </span>
                            )}

                        </div>

                        {/* PUNTOS */}
                        <div className="form-group">

                            <label>Puntos 
                                <span className="required">*</span>
                            </label>

                            <input
                                type="number"
                                name="puntos"
                                value={formData.puntos ?? ""}
                                onChange={onInputChange}
                                min={0}
                                className={errors.puntos ? "input-error" : ""}
                            />

                            {errors.puntos && (
                                <span className="error-text">
                                    {errors.puntos}
                                </span>
                            )}

                        </div>

                        {/* DESCRIPCIÓN */}
                        <div className="form-group full-width">

                            <label>Descripción 
                                <span className="required">*</span>
                            </label>

                            <textarea
                                name="descripcion"
                                rows={4}
                                value={formData.descripcion || ""}
                                onChange={onInputChange}
                                maxLength={300}
                                className={
                                    errors.descripcion ? "input-error" : ""
                                }
                            />

                            <small>
                                {(formData.descripcion || "").length}/300
                            </small>

                            {errors.descripcion && (
                                <span className="error-text">
                                    {errors.descripcion}
                                </span>
                            )}

                        </div>

                    </div>

                    {/* FOOTER */}
                    <footer className="modal-footer">

                        <button
                            type="button"
                            className="btn-cancel"
                            onClick={onClose}
                        >
                            Cancelar
                        </button>

                        <button type="submit" className="btn-primary">
                            {showCrear ? "Crear" : "Guardar Cambios"}
                        </button>

                    </footer>

                </form>

            </section>

        </section>
    );
};
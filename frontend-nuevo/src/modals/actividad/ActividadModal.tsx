import { type Actividad } from "../../interfaces/Actividad";
import { obtenerFechaHoy } from "../../utils/actividad/actividadHelpers";

interface Props {

    showCrear: boolean;
    showEditar: boolean;

    formActividad: Partial<Actividad>;

    errors: Record<string, string>;

    areas: any[];

    botonDeshabilitado: boolean;

    onClose: () => void;

    onSubmit: (
        e: React.FormEvent
    ) => void;

    onInputChange: (
        e: React.ChangeEvent<
            HTMLInputElement |
            HTMLSelectElement |
            HTMLTextAreaElement
        >
    ) => void;
}

export const ActividadModal = ({
    showCrear,
    showEditar,
    formActividad,
    errors,
    areas,
    botonDeshabilitado,
    onClose,
    onSubmit,
    onInputChange
}: Props) => {

    if (!showCrear && !showEditar)
        return null;

    return (

        <section className="modal-overlay show-modal">

            <section className="modal-content">

                <header className="modal-header">

                    <div>

                        <h3>

                            {showCrear
                                ? "Nueva Actividad"
                                : "Editar Actividad"}

                        </h3>

                        <p>
                            Ingrese los detalles de la actividad
                        </p>

                    </div>

                    <button
                        className="btn-close-modal"
                        onClick={onClose}
                    >

                        <i className="fa-solid fa-xmark"></i>

                    </button>

                </header>

                {/* noValidate: desactiva los mensajes nativos del navegador
                    ("debe ser mayor o igual a 0"). Todas las reglas las
                    valida la página con nuestros propios textos (incluida
                    la fecha, que se compara con hoy en Actividadades). */}
                <form onSubmit={onSubmit} noValidate>

                    {Object.keys(errors).length > 0 && (
                        <div className="form-error-alert">
                            <i className="fa-solid fa-circle-exclamation"></i>

                            Faltan campos obligatorios por completar

                        </div>

                    )}

                    <div className="form-grid">

                        {/* NOMBRE */}

                        <div className="form-group">

                            <label>
                                Nombre
                                <span className="required">*</span>
                            </label>

                            <input
                                type="text"
                                name="nombre_actividad"
                                placeholder="Ej: Torneo de Fútbol"
                                value={formActividad.nombre_actividad || ""}
                                onChange={onInputChange}
                                maxLength={80}
                                className={`form-input ${
                                    errors.nombre_actividad
                                        ? "input-error"
                                        : ""
                                }`}
                            />

                            <small>
                                {(formActividad.nombre_actividad || "").length}/80
                            </small>

                            {errors.nombre_actividad && (

                                <span className="error-text">
                                    {errors.nombre_actividad}
                                </span>

                            )}

                        </div>

                        {/* FECHA */}

                        <div className="form-group">

                            <label>
                                Fecha
                                <span className="required">*</span>
                            </label>

                            <input
                                type="date"
                                name="fecha_actividad"
                                value={formActividad.fecha_actividad || ""}
                                onChange={onInputChange}
                                min={obtenerFechaHoy()}
                                className={`form-input ${
                                    errors.fecha_actividad
                                        ? "input-error"
                                        : ""
                                }`}
                            />

                            {errors.fecha_actividad && (

                                <span className="error-text">
                                    {errors.fecha_actividad}
                                </span>

                            )}

                        </div>

                        {/* AREA */}

                        <div className="form-group">

                            <label>
                                Área Estratégica
                                <span className="required">*</span>
                            </label>

                            <select
                                name="id_area"
                                value={formActividad.id_area || ""}
                                onChange={onInputChange}
                                className={`form-input ${
                                    errors.id_area
                                        ? "input-error"
                                        : ""
                                }`}
                            >

                                <option value="">
                                    Seleccione un área
                                </option>

                                {areas.map(a => (

                                    <option
                                        key={a.id_area}
                                        value={a.id_area}
                                    >
                                        {a.nombre_area}
                                    </option>

                                ))}

                            </select>

                            {errors.id_area && (

                                <span className="error-text">
                                    {errors.id_area}
                                </span>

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
                                name="puntos_actividad"
                                value={formActividad.puntos_actividad ?? ""}
                                onChange={onInputChange}
                                min={0}
                                max={100}
                                className={`form-input ${
                                    errors.puntos_actividad
                                        ? "input-error"
                                        : ""
                                }`}
                            />

                            {errors.puntos_actividad && (

                                <span className="error-text">
                                    {errors.puntos_actividad}
                                </span>

                            )}

                        </div>  

                        <div className ="form-group">
                            <label>
                                Cupos
                                <span className="required">*</span>
                            </label>

                            <input type="number" 
                                name="cupos_actividad" 
                                value={formActividad.cupos_actividad ?? ""}
                                onChange={onInputChange}
                                min={1}
                                step={1}
                                className={`form-input ${
                                    errors.cupos
                                        ? "input-error"
                                        : ""
                                
                                }`}
                            />
                        </div>

                        {/* UBICACION */}

                        <div className="form-group full-width">

                            <label>
                                Ubicación
                                <span className="required">*</span>
                            </label>

                            <input
                                type="text"
                                name="localizacion_actividad"
                                placeholder="Ej: Auditorio Central"
                                value={formActividad.localizacion_actividad || ""}
                                onChange={onInputChange}
                                maxLength={120}
                                className={`form-input ${
                                    errors.localizacion_actividad
                                        ? "input-error"
                                        : ""
                                }`}
                            />

                            <small>
                                {(formActividad.localizacion_actividad || "").length}/120
                            </small>

                            {errors.localizacion_actividad && (

                                <span className="error-text">
                                    {errors.localizacion_actividad}
                                </span>

                            )}

                        </div>

                        {/* DESCRIPCION */}

                        <div className="form-group full-width">

                            <label>
                                Descripción
                                <span className="required">*</span>
                            </label>

                            <textarea
                                name="descripcion_actividad"
                                placeholder="Describa la actividad"
                                rows={3}
                                value={formActividad.descripcion_actividad || ""}
                                onChange={onInputChange}
                                maxLength={300}
                                className={`form-input ${
                                    errors.descripcion_actividad
                                        ? "input-error"
                                        : ""
                                }`}
                            />

                            <small>
                                {(formActividad.descripcion_actividad || "").length}/300
                            </small>

                            {errors.descripcion_actividad && (

                                <span className="error-text">
                                    {errors.descripcion_actividad}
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

                        <button
                            type="submit"
                            className="btn-primary"
                            disabled={botonDeshabilitado}
                        >

                            {showCrear
                                ? "Crear"
                                : "Guardar Cambios"}

                        </button>

                    </footer>

                </form>

            </section>

        </section>
    );
};
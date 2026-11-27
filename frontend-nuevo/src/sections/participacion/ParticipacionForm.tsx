import { type Actividad } from "../../interfaces/Actividad";
import { type Estudiante } from "../../interfaces/Estudiante";

interface Props {
    busquedaCodigo: string;
    setBusquedaCodigo: (v: string) => void;

    estudianteEncontrado: Estudiante | null;

    formData: {
        id_actividad: string;
        id_criterio: string;
        tipo_participacion: string;
        fecha_participacion: string;
    };

    actividadesDisponibles: Actividad[];
    errors: Record<string, string>;
    onBuscarEstudiante: () => void;
    onChange: (
        e: React.ChangeEvent<
            HTMLInputElement | HTMLSelectElement
        >
    ) => void;
    criterios?: any[];
    onSubmit: (e: React.FormEvent) => void;
}

export const ParticipacionForm = ({
    busquedaCodigo,
    setBusquedaCodigo,
    estudianteEncontrado,
    formData,
    actividadesDisponibles,
    errors,
    onBuscarEstudiante,
    onChange,
    criterios,
    onSubmit
}: Props) => {
    
    {console.log("CRITERIOS EN FORMULARIO:", criterios)}

    return (
        <section className="card form-card" style={{ height: "fit-content" }}>

            <header className="card-header bg-white">
                <i className="fa-solid fa-user-plus icon-blue"></i>
                <h3>Registrar Participación</h3>
            </header>

            <form className="participacion-form" onSubmit={onSubmit}>

                {/* ALERTA GENERAL */}
                {Object.keys(errors).length > 0 && (
                    <div className="form-error-alert">
                        <i className="fa-solid fa-circle-exclamation"></i>
                        Faltan campos obligatorios por completar
                    </div>
                )}

                {/* CÓDIGO ESTUDIANTE */}
                <div className="form-group codigo-estudiante-group">
                    <label>
                        Codigo del estudiante <span className="required">*</span>
                    </label>

                    <div className="search-container">
                        <input
                            type="text"
                            placeholder="Ingrese código..."
                            value={busquedaCodigo}
                            onChange={(e) => setBusquedaCodigo(e.target.value)}
                            className={`form-control ${errors.id_estudiante ? "input-error" : ""}`}
                        />

                        <button
                            type="button"
                            className="btn btn-search"
                            onClick={onBuscarEstudiante}
                            title="Buscar estudiante"
                            aria-label="Buscar estudiante"
                        >
                            <i className="fa-solid fa-magnifying-glass"></i>
                        </button>
                    </div>

                    {errors.id_estudiante && (
                        <small className="error-text">
                            {errors.id_estudiante}
                        </small>
                    )}
                </div>

                {/* NOMBRE */}
                <div className="form-group">
                    <label>Nombre</label>
                    <input
                        type="text"
                        readOnly
                        value={estudianteEncontrado?.nombre_estudiante || ""}
                        className="form-control readonly-input"
                    />
                </div>

                {/* PROGRAMA */}
                <div className="form-group">
                    <label>Programa</label>
                    <input
                        type="text"
                        readOnly
                        value={estudianteEncontrado?.programa_estudiante || ""}
                        className="form-control readonly-input"
                    />
                </div>

                {/* FACULTAD */}
                <div className="form-group">
                    <label>Facultad</label>
                    <input
                        type="text"
                        readOnly
                        value={estudianteEncontrado?.facultad_estudiante || ""}
                        className="form-control readonly-input"
                    />
                </div>

                {/* ACTIVIDAD */}
                <div className="form-group">
                    <label>
                        Actividad <span className="required">*</span>
                    </label>

                    <select
                        name="id_actividad"
                        value={formData.id_actividad}
                        onChange={onChange}
                        className={`form-control ${errors.id_actividad ? "input-error" : ""}`}
                    >
                        <option value="">Seleccione actividad</option>

                        {actividadesDisponibles.filter((act) => {
                            if (!act.fecha_actividad) return false;

                            const fechaActividad = act.fecha_actividad.split("T")[0];
                            const hoy = new Date().toISOString().split("T")[0];

                            return fechaActividad >= hoy;
                        }).map((act) => (
                            <option 
                                key={act.id_actividad} 
                                value={act.id_actividad}
                            >
                                {act.nombre_actividad}
                                {" - "}
                                {act.cupos_disponibles ?? act.cupos_actividad} cupos disponibles
                            </option>
                        ))}
                    </select>

                    {errors.id_actividad && (
                        <small className="error-text">
                            {errors.id_actividad}
                        </small>
                    )}
                </div>

                
                {/* CRITERIO */}
                <div className ="form-group">
                    <label> Criterio <span className="required">*</span></label>
                    <select
                        name="id_criterio"
                        value={formData.id_criterio}
                        onChange={onChange}
                        className={`form-control ${
                            errors.id_criterio ? "input-error" : ""
                        }`}
                    >
                        
                        <option value="">Seleccione criterio</option>
                        
                        {(criterios ?? []).map((c) => (
                            
                            <option
                                key={c.id_criterio}
                                value={c.id_criterio}
                            >
                                {c.nombre} (+{c.puntos} pts)
                            </option>
                        ))}
                        
                    </select>
                    {errors.id_criterio && (
                        <small className="error-text">
                            {errors.id_criterio}
                        </small>
                    )}
                </div>


                {/* TIPO PARTICIPACIÓN */}
                <div className="form-group">
                    <label>
                        Tipo de Participación <span className="required">*</span>
                    </label>

                    <select
                        name="tipo_participacion"
                        value={formData.tipo_participacion}
                        onChange={onChange}
                        className={`form-control ${errors.tipo_participacion ? "input-error" : ""}`}
                    >
                        <option value="">Seleccione tipo</option>
                        <option value="Monitor">Monitor (+2 pts)</option>
                        <option value="Semillero">Semillero (+6 pts)</option>
                        <option value="Representante">Representante (+3 pts)</option>
                        <option value="Expositor">Expositor (+4 pts)</option>
                        <option value="Competidor">Competidor (+4 pts)</option>
                        <option value="Organizador">Organizador (+5 pts)</option>
                        <option value="Participante">Participante (+2 pts)</option>
                    </select>

                    {errors.tipo_participacion && (
                        <small className="error-text">
                            {errors.tipo_participacion}
                        </small>
                    )}
                </div>

                {/* FECHA */}
                <div className="form-group">
                    <label>Fecha</label>

                    <input
                        type="date"
                        className="form-control readonly-input"
                        value={
                            actividadesDisponibles.find(
                                (act) =>
                                    act.id_actividad === Number(formData.id_actividad)
                            )?.fecha_actividad?.split("T")[0] || ""
                        }
                        readOnly
                    />
                </div>

                {/* TOTAL PUNTOS */}
                <div className="form-group">
                    <label>Total</label>

                    <div className="total-puntos-box">

                        <strong>
                            {
                                Number(actividadesDisponibles.find((act) =>
                                            act.id_actividad === Number(formData.id_actividad)
                                    )?.puntos_actividad || 0
                                )
                                +
                                Number((criterios ?? []).find((c) =>
                                            c.id_criterio === Number(formData.id_criterio)
                                    )?.puntos || 0
                                )
                                +
                                (
                                    {
                                        Participante: 2,
                                        Representante: 3,
                                        Monitor: 2,
                                        Competidor: 4,
                                        Semillero: 6,
                                        Expositor: 4,
                                        Organizador: 5
                                    }[formData.tipo_participacion] || 0
                                )
                            } pts
                        </strong>
                    </div>
                </div>

                {/* BOTÓN */}
                <button type="submit" className="btn btn-submit-form">
                    <i className="fa-regular fa-circle-check"></i>
                    Registrar Participación
                </button>

            </form>
        </section>
    );
};
import { type Actividad } from "../../interfaces/Actividad";
import { type Estudiante } from "../../interfaces/Estudiante";
import { BuscadorSelect } from "../../components/BuscadorSelect";

interface Opcion {
    value: string;
    label: string;
}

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

    // Actividades disponibles y vigentes
    const actividadesVigentes = actividadesDisponibles.filter((act) => {

        if (!act.fecha_actividad) return false;

        const fechaActividad = act.fecha_actividad.split("T")[0];
        const hoy = new Date().toISOString().split("T")[0];

        return fechaActividad >= hoy;
    });

    // Opciones para el buscador de actividades
    const opcionesActividades: Opcion[] = actividadesVigentes.map((act) => ({
        value: String(act.id_actividad),
        label: act.nombre_actividad
    }));

    // Opciones para el buscador de criterios
    const opcionesCriterios: Opcion[] = (criterios ?? []).map((c) => ({
        value: String(c.id_criterio),
        label: `${c.nombre} (+${c.puntos} pts)`
    }));

    // Opciones para el buscador de tipos de participacion
    const opcionesTipos: Opcion[] = [
        {
            value: "Monitor",
            label: "Monitor (+2 pts)"
        },
        {
            value: "Semillero",
            label: "Semillero (+6 pts)"
        },
        {
            value: "Representante",
            label: "Representante (+3 pts)"
        },
        {
            value: "Expositor",
            label: "Expositor (+4 pts)"
        },
        {
            value: "Competidor",
            label: "Competidor (+4 pts)"
        },
        {
            value: "Organizador",
            label: "Organizador (+5 pts)"
        },
        {
            value: "Participante",
            label: "Participante (+2 pts)"
        }
    ];

    // Actividad seleccionada
    const actividadSeleccionada = actividadesDisponibles.find(
        (act) =>
            Number(act.id_actividad) === Number(formData.id_actividad)
    );

    // Criterio seleccionado
    const criterioSeleccionado = (criterios ?? []).find(
        (c) =>
            Number(c.id_criterio) === Number(formData.id_criterio)
    );

    // Puntos del tipo de participacion
    const puntosTipo: Record<string, number> = {
        Participante: 2,
        Representante: 3,
        Monitor: 2,
        Competidor: 4,
        Semillero: 6,
        Expositor: 4,
        Organizador: 5
    };

    // Total de puntos
    const totalPuntos =
        Number(actividadSeleccionada?.puntos_actividad || 0) +
        Number(criterioSeleccionado?.puntos || 0) +
        Number(puntosTipo[formData.tipo_participacion] || 0);

    return (
        <section
            className="card form-card"
            style={{ height: "fit-content" }}
        >

            <header className="card-header bg-white">
                <i className="fa-solid fa-user-plus icon-blue"></i>
                <h3>Registrar Participación</h3>
            </header>

            <form
                className="participacion-form"
                onSubmit={onSubmit}
            >

                {/* ALERTA GENERAL */}
                {Object.keys(errors).length > 0 && (
                    <div className="form-error-alert">
                        <i className="fa-solid fa-circle-exclamation"></i>
                        Faltan campos obligatorios por completar
                    </div>
                )}

                {/* CODIGO DEL ESTUDIANTE */}
                <div className="form-group codigo-estudiante-group">

                    <label>
                        Codigo del estudiante{" "}
                        <span className="required">*</span>
                    </label>

                    <div className="search-container">

                        <input
                            type="text"
                            placeholder="Ingrese código..."
                            value={busquedaCodigo}
                            className={`form-control ${
                                errors.id_estudiante ? "input-error" : ""
                            }`}
                            onChange={(e) => {
                                setBusquedaCodigo(e.target.value);
                            }}
                            onKeyDown={(e) => {
                                if (e.key === "Enter") {
                                    e.preventDefault();
                                    onBuscarEstudiante();
                                }
                            }}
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
                        value={
                            estudianteEncontrado?.nombre_estudiante || ""
                        }
                        className="form-control readonly-input"
                    />

                </div>

                {/* PROGRAMA */}
                <div className="form-group">

                    <label>Programa</label>

                    <input
                        type="text"
                        readOnly
                        value={
                            estudianteEncontrado?.programa_estudiante || ""
                        }
                        className="form-control readonly-input"
                    />

                </div>

                {/* FACULTAD */}
                <div className="form-group">

                    <label>Facultad</label>

                    <input
                        type="text"
                        readOnly
                        value={
                            estudianteEncontrado?.facultad_estudiante || ""
                        }
                        className="form-control readonly-input"
                    />

                </div>

                {/* ACTIVIDAD */}
                <div className="form-group">

                    <label>
                        Actividad{" "}
                        <span className="required">*</span>
                    </label>

                    <BuscadorSelect
                        opciones={opcionesActividades}
                        value={formData.id_actividad}
                        placeholder="Seleccione actividad"
                        className={
                            errors.id_actividad ? "input-error" : ""
                        }
                        onChange={(value) => {

                            onChange({
                                target: {
                                    name: "id_actividad",
                                    value
                                }
                            } as React.ChangeEvent<HTMLSelectElement>);

                        }}
                    />

                    {errors.id_actividad && (
                        <small className="error-text">
                            {errors.id_actividad}
                        </small>
                    )}

                </div>

                {/* CRITERIO */}
                <div className="form-group">

                    <label>
                        Criterio{" "}
                        <span className="required">*</span>
                    </label>

                    <BuscadorSelect
                        opciones={opcionesCriterios}
                        value={formData.id_criterio}
                        placeholder="Seleccione criterio"
                        className={
                            errors.id_criterio ? "input-error" : ""
                        }
                        onChange={(value) => {

                            onChange({
                                target: {
                                    name: "id_criterio",
                                    value
                                }
                            } as React.ChangeEvent<HTMLSelectElement>);

                        }}
                    />

                    {errors.id_criterio && (
                        <small className="error-text">
                            {errors.id_criterio}
                        </small>
                    )}

                </div>

                {/* TIPO DE PARTICIPACION */}
                <div className="form-group">

                    <label>
                        Tipo de Participación{" "}
                        <span className="required">*</span>
                    </label>

                    <BuscadorSelect
                        opciones={opcionesTipos}
                        value={formData.tipo_participacion}
                        placeholder="Seleccione tipo"
                        className={
                            errors.tipo_participacion ? "input-error" : ""
                        }
                        onChange={(value) => {

                            onChange({
                                target: {
                                    name: "tipo_participacion",
                                    value
                                }
                            } as React.ChangeEvent<HTMLSelectElement>);

                        }}
                    />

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
                            actividadSeleccionada?.fecha_actividad
                                ? actividadSeleccionada.fecha_actividad.split("T")[0]
                                : ""
                        }
                        readOnly
                    />

                </div>

                {/* TOTAL DE PUNTOS */}
                <div className="form-group">

                    <label>Total</label>

                    <div className="total-puntos-box">

                        <strong>
                            {totalPuntos} pts
                        </strong>

                    </div>

                </div>

                {/* BOTON */}
                <button
                    type="submit"
                    className="btn btn-submit-form"
                >
                    <i className="fa-regular fa-circle-check"></i>
                    Registrar Participación
                </button>

            </form>

        </section>
    );
};
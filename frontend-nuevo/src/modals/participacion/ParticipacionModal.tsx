import { useState, useEffect } from "react";
import { type Participacion } from "../../interfaces/Participacion";
import { type CriterioPuntuacion } from "../../interfaces/CriterioPuntuacion";
import { type Actividad } from "../../interfaces/Actividad";
import { alertaActualizado, alertaMotivoCambioParticipacion } from "../../alerts/participacion/participacionAlerts";
import { alertaErrorActualizar } from "../../alerts/actividad/actividadAlerts";

interface RespuestaAPI {
    success: boolean;
    mensaje: string;
}

interface Props {
    isOpen: boolean;
    onClose: () => void;

    participacion: Participacion | null;
    actividades: Actividad[];
    criterios: CriterioPuntuacion[];

    onUpdate: (
        id: number,
        data: Participacion,
        motivo_cambio: string,
        usar_snapshot: boolean
    ) => Promise<RespuestaAPI>;
}

export const ParticipacionModal = ({
    isOpen,
    onClose,
    participacion,
    actividades,
    criterios,
    onUpdate
}: Props) => {

    const [formData, setFormData] = useState({
        id_participacion: 0,
        id_estudiante: 0,
        nombre_estudiante: "",
        id_actividad: "",
        id_criterio: "",
        tipo_participacion: "",
    });



    const actividadSeleccionada = actividades.find(
        (act) => act.id_actividad === Number(formData.id_actividad)
    );

    useEffect(() => {

        if (participacion) {
            console.log("PARTICIPACIÓN QUE LLEGA AL MODAL:", participacion);

            setFormData({
                id_participacion: participacion.id_participacion!,
                id_estudiante: participacion.id_estudiante,
                nombre_estudiante: (participacion as any).nombre_estudiante || "",
                id_actividad: String(participacion.id_actividad),
                id_criterio: participacion.id_criterio !== null
                    ? `original-${participacion.id_criterio}`
                    : "original-eliminado",
                tipo_participacion: participacion.tipo_participacion,
            });
        }
    }, [participacion]);

    if (!isOpen || !participacion) return null;

    return (
        <section className="modal-overlay show-modal">

            <section className="modal-content">

                <button className="btn-close-modal" onClick={onClose}>
                    <i className="fa-solid fa-xmark"></i>
                </button>

                <header className="modal-header">
                    <h3>Editar Participación</h3>
                    <p>Modifique el registro de participación</p>
                </header>

                <form
                    onSubmit={async (e) => {
                        e.preventDefault();
                        onClose();


                        const motivo = await alertaMotivoCambioParticipacion();
                        if (!motivo.isConfirmed)
                            return;

                        let idCriterio = 0;
                        let usarSnapshot = false;

                        if (formData.id_criterio.startsWith("original-")) {

                            if (participacion.id_criterio !== null) {
                                idCriterio = Number(participacion.id_criterio);
                            }

                            usarSnapshot = true;

                        } else if (formData.id_criterio === "original-eliminado") {
                            // El criterio original fue eliminado.
                            // No se seleccionó otro criterio, por lo tanto se conserva el snapshot histórico.
                            idCriterio = 0;
                            usarSnapshot = true;

                        } else if (formData.id_criterio.startsWith("actual-")) {

                            idCriterio = Number(
                                formData.id_criterio.replace("actual-", "")
                            );
                            usarSnapshot = false;

                        } else {

                            idCriterio = Number(formData.id_criterio);
                            usarSnapshot = false;

                        }

                        const resultado = await onUpdate(
                            formData.id_participacion,
                            {
                                id_estudiante: formData.id_estudiante,
                                id_actividad: Number(formData.id_actividad),
                                id_criterio: idCriterio,
                                tipo_participacion: formData.tipo_participacion,
                                fecha_participacion:
                                    actividadSeleccionada?.fecha_actividad?.split("T")[0] || "",
                            },
                            motivo.value.trim(),
                            usarSnapshot
                        );

                        if (resultado.success) {
                            alertaActualizado(resultado.mensaje);
                        } else {
                            alertaErrorActualizar(resultado.mensaje);
                        }
                    }}
                >

                    <div className="form-grid">


                        <div className="form-group full-width">
                            <label>Estudiante</label>

                            <input
                                className="form-control readonly-input"
                                value={formData.nombre_estudiante}
                                readOnly
                            />
                        </div>

                        {/* ACTIVIDAD */}
                        <div className="form-group full-width">
                            <label>Actividad</label>

                            <select
                                className="form-control"
                                value={formData.id_actividad}
                                onChange={(e) =>
                                    setFormData({
                                        ...formData,
                                        id_actividad: e.target.value
                                    })
                                }
                                required
                            >
                                {actividades
                                    .filter((act) => {
                                        // Mantener visible la actividad que ya tiene esta participación
                                        if (act.id_actividad === participacion.id_actividad) {
                                            return true;
                                        }

                                        // Las demás solo si están vigentes
                                        const fechaActividad = new Date(act.fecha_actividad);
                                        const hoy = new Date();

                                        fechaActividad.setHours(0, 0, 0, 0);
                                        hoy.setHours(0, 0, 0, 0);

                                        return fechaActividad >= hoy;
                                    })
                                    .map((act) => (
                                        <option
                                            key={act.id_actividad}
                                            value={act.id_actividad}
                                        >
                                            {act.nombre_actividad}
                                        </option>
                                    ))}
                            </select>
                        </div>

                        {/* CRITERIO */}
                        <div className="form-group full-width">
                            <label>Criterio</label>

                            <select
                                className="form-control"
                                value={formData.id_criterio}
                                onChange={(e) =>
                                    setFormData({
                                        ...formData,
                                        id_criterio: e.target.value
                                    })
                                }
                                required
                            >

                                {participacion.nombre_criterio && (
                                    <option value={participacion.id_criterio !== null
                                        ? `original-${participacion.id_criterio}`
                                        : "original-eliminado"
                                    }>
                                        {participacion.nombre_criterio}
                                        {" "}
                                        ({participacion.puntos_criterio} pts)
                                        {participacion.id_criterio === null && " - Eliminado"}

                                    </option>
                                )}

                                {participacion.id_criterio !== null &&
                                    criterios.some(
                                        (criterio) =>
                                            criterio.id_criterio === participacion.id_criterio &&
                                            (
                                                criterio.nombre !== participacion.nombre_criterio ||
                                                criterio.puntos !== participacion.puntos_criterio
                                            )
                                    ) && (
                                        <option
                                            value={`actual-${participacion.id_criterio}`}
                                        >
                                            {criterios.find((criterio) => criterio.id_criterio === participacion.id_criterio)?.nombre}
                                            {" "}
                                            ({criterios.find((criterio) => criterio.id_criterio === participacion.id_criterio)?.puntos} pts)
                                        </option>
                                    )}

                                {/* DEMÁS CRITERIOS */}
                                {criterios
                                    .filter((criterio) => criterio.id_criterio !== participacion.id_criterio
                                    ).map((criterio) => (
                                        <option
                                            key={criterio.id_criterio}
                                            value={String(criterio.id_criterio)}
                                        >
                                            {criterio.nombre} (+{criterio.puntos} pts)
                                        </option>
                                    ))
                                }
                            </select>
                        </div>

                        {/* TIPO */}
                        <div className="form-group full-width">
                            <label>Tipo de Participación</label>

                            <select
                                className="form-control"
                                value={formData.tipo_participacion}
                                onChange={(e) =>
                                    setFormData({
                                        ...formData,
                                        tipo_participacion: e.target.value
                                    })
                                }
                                required
                            >
                                <option value="Monitor">Monitor (+2 pts)</option>
                                <option value="Semillero">Semillero (+6 pts)</option>
                                <option value="Representante">Representante (+3 pts)</option>
                                <option value="Expositor">Expositor (+4 pts)</option>
                                <option value="Competidor">Competidor (+4 pts)</option>
                                <option value="Organizador">Organizador (+5 pts)</option>
                                <option value="Participante">Participante (+2 pts)</option>
                            </select>
                        </div>


                        <div className="form-group full-width">
                            <label>Fecha de la Actividad</label>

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
                            className="btn btn-primary"
                        >
                            Guardar Cambios
                        </button>
                    </footer>

                </form>

            </section>
        </section>
    );
};
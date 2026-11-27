import { API_URL } from "../constans/api";
import { useState } from "react";

import { useParticipaciones } from "../hooks/useParticipacion";
import { useActividades } from "../hooks/useActividades";

import { type Participacion } from "../interfaces/Participacion";
import { type Estudiante } from "../interfaces/Estudiante";

import { ParticipacionForm } from "../sections/participacion/ParticipacionForm";
import { ParticipacionTable } from "../sections/participacion/ParticipacionTable";
import { ParticipacionModal } from "../modals/participacion/ParticipacionModal";

import {
    alertaBusquedaSinResultados,
    alertaErrorBusqueda,
    alertaRegistroExitoso,
    alertaErrorRegistro,
    alertaConfirmarEliminacionParticipacion,
    alertaEliminado,
    alertaErrorEliminar
} from "../alerts/participacion/participacionAlerts";

import { estadoInicialParticipacion } from "../constans/participacion/participacionInitialState";
import "../assets/css/participacion.css";

const Participaciones = () => {

    const {
        participaciones,
        criterios,
        crearParticipacion,
        eliminarParticipacion,
        actualizarParticipacion
    } = useParticipaciones();

    const { 
        actividades,
        refetch: refetchActividades
    } = useActividades();


    // =========================
    // ESTADOS
    // =========================
    const [busquedaCodigo, setBusquedaCodigo] = useState("");
    const [estudianteEncontrado, setEstudianteEncontrado] =
        useState<Estudiante | null>(null);

    const [fechaInicio, setFechaInicio] = useState<string>("");
    const [fechaFin, setFechaFin] = useState<string>("");

    const [errors, setErrors] = useState<Record<string, string>>({});
    const [intentoSubmit, setIntentoSubmit] = useState(false);
    const [formData, setFormData] = useState(estadoInicialParticipacion);
    const [selectedParticipacion, setSelectedParticipacion] = useState<Participacion | null>(null);

    const [isModalOpen, setIsModalOpen] = useState(false);

    // =========================
    // BUSCAR ESTUDIANTE
    // =========================
    const buscarEstudiante = async () => {

        if (!busquedaCodigo.trim()) {

            setErrors({
                id_estudiante: "Ingrese el código del estudiante"
            });

            return;
        }

        try {

            const res = await fetch(`${API_URL}/estudiantes`);

            const data: Estudiante[] = await res.json();
            const estudiante = data.find(e => String(e.codigo_estudiante) === String(busquedaCodigo));

            if (!estudiante) {

                setEstudianteEncontrado(null);
                alertaBusquedaSinResultados();

                return;
            }

            setEstudianteEncontrado(estudiante);

            setErrors(prev => ({
                ...prev,
                id_estudiante: ""
            }));

        } catch (error) {

            alertaErrorBusqueda();
        }
    };

    // =========================
    // VALIDACIÓN
    // =========================
    const validar = () => {

        const newErrors: Record<string, string> = {};

        if (!estudianteEncontrado) {
            newErrors.id_estudiante = "Debe buscar un estudiante";
        }

        if (!formData.id_actividad) {
            newErrors.id_actividad = "Seleccione una actividad";
        }

        if (!formData.tipo_participacion) {
            newErrors.tipo_participacion = "Seleccione un tipo";
        }
        
        if (!formData.id_criterio) {
            newErrors.id_criterio = "Seleccione un criterio";
        }

        setErrors(newErrors);

        return Object.keys(newErrors).length === 0;
    };

    // =========================
    // REGISTRAR
    // =========================
    const handleSubmit = async (e: React.FormEvent) => {

        e.preventDefault();

        setIntentoSubmit(true);

        if (!validar()) return;

        const actividad = actividades.find(
            a => Number(a.id_actividad) === Number(formData.id_actividad)
        );

        const payload: Participacion = {
            id_participacion: undefined,
            id_estudiante: estudianteEncontrado!.id_estudiante,
            id_actividad: Number(formData.id_actividad),
            id_criterio: Number(formData.id_criterio),
            tipo_participacion: formData.tipo_participacion,

            fecha_participacion: actividad?.fecha_actividad
                ? actividad.fecha_actividad.split("T")[0]
                : ""
        };

        const res = await crearParticipacion(payload);

        if (res.success) {

            await refetchActividades();

            alertaRegistroExitoso();
            setFormData(estadoInicialParticipacion);
            setErrors({});

            setIntentoSubmit(false);

        } else {

            alertaErrorRegistro(String(res.error));
        }
    };

    // =========================
    // ELIMINAR
    // =========================
    const handleDelete = async (id: number) => {
        
        const confirm = await alertaConfirmarEliminacionParticipacion();
        if (!confirm.isConfirmed) return;

        const motivo = String(confirm.value || "").trim();
        if(!motivo){
            alertaErrorEliminar(
                "Debe ingresar un motivo para eliminar la participacion."
            );
            return;
        }

        const resultado = await eliminarParticipacion(id, motivo);
       

            if (resultado.success) {
                alertaEliminado();


            } else {
                alertaErrorEliminar(resultado.mensaje);
            }
    };

    // =========================
    // EDITAR
    // =========================
    const handleEdit = async (p: Participacion) => {
        setSelectedParticipacion(p);
        setIsModalOpen(true);
    };
    

    // =========================
    // ACTIVIDADES DISPONIBLES
    // =========================
    const actividadesDisponibles = actividades.filter(act => {

        if (!estudianteEncontrado) return false;
        if (act.cerrada) return false;
        if(
            act.cupos_disponibles !== undefined &&
            Number(act.cupos_disponibles) <= 0
        ){
            return false;
        }

        return !participaciones.some(p =>
            Number(p.id_estudiante) === estudianteEncontrado.id_estudiante &&
            Number(p.id_actividad) === act.id_actividad
        );
    });

    const actividadesEdit = selectedParticipacion
        ? actividades.filter((act) =>
              !participaciones.some((p) =>
                  Number(p.id_estudiante) === Number(selectedParticipacion.id_estudiante) &&
                  Number(p.id_actividad) === act.id_actividad &&
                  Number(p.id_participacion) !== Number(selectedParticipacion.id_participacion)
              )
          )
        : actividades;

    const participacionesEstudiante = participaciones.filter(p =>
    estudianteEncontrado
        ? Number(p.id_estudiante) === estudianteEncontrado.id_estudiante
        : false
    );

    const participacionesFiltradas = participacionesEstudiante.filter(p => {

        const fecha = p.fecha_participacion?.split("T")[0];

        return (
            (!fechaInicio || fecha >= fechaInicio) &&
            (!fechaFin || fecha <= fechaFin)
        );

    });

    // =========================
    // RENDER
    // =========================
    return (

        <section className="view-container">

            {/* HEADER */}
            <header className="view-header">

                <div className="flex-between">

                    <div className="titles">

                        <h2>
                            Participación
                        </h2>

                        <p>
                            Registre la participación de estudiantes
                            en actividades institucionales
                        </p>

                    </div>

                </div>

            </header>

            {/* CONTENIDO */}
            <section className="participacion-grid">

                <ParticipacionForm
                    busquedaCodigo={busquedaCodigo}
                    setBusquedaCodigo={setBusquedaCodigo}
                    estudianteEncontrado={estudianteEncontrado}
                    formData={formData}
                    actividadesDisponibles={actividadesDisponibles}
                    criterios={criterios}
                    errors={intentoSubmit ? errors : {}}
                    onBuscarEstudiante={buscarEstudiante}
                    onChange={(e) =>
                        setFormData({
                            ...formData,
                            [e.target.name]: e.target.value
                        })
                    }
                    onSubmit={handleSubmit}
                />

                <ParticipacionTable
                    participaciones={participacionesFiltradas}
                    estudianteEncontrado={estudianteEncontrado}

                    fechaInicio={fechaInicio}
                    setFechaInicio={setFechaInicio}

                    fechaFin={fechaFin}
                    setFechaFin={setFechaFin}

                    onEdit={handleEdit}
                    onDelete={handleDelete}
                />
            </section>

            {/* MODAL */}
            <ParticipacionModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                participacion={selectedParticipacion}
                actividades={actividadesEdit}
                criterios={criterios}
                onUpdate={actualizarParticipacion}
            />

        </section>
    );
};

export default Participaciones;
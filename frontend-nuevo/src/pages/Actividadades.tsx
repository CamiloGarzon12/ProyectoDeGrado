import { useState } from 'react';

import { useActividades } from '../hooks/useActividades';
import { useAreas } from '../hooks/useAreas';

import { type Actividad } from '../interfaces/Actividad';

import { estadoInicialFormulario }
from '../constans/actividad/actividadInitialState';

import { validarFormulario }
from '../utils/actividad/actividadValidacion';

import { parsearNumeroInput }
from '../utils/numeros/numeroInput';

import { filtrarActividades }
from '../utils/actividad/actividadFiltros';

import { obtenerFechaHoy }
from '../utils/actividad/actividadHelpers';

import { ActividadHeader }
from '../sections/actividad/ActividadHeader';

import { ActividadSearch }
from '../sections/actividad/ActividadSearch';

import { ActividadTable }
from '../sections/actividad/ActividadTable';

import { ActividadTabs, type TabActividades }
from '../sections/actividad/ActividadTabs';

import { ActividadModal }
from '../modals/actividad/ActividadModal';

import { ActividadEstudiantesModal }
from '../modals/actividad/ActividadEstudiantesModal';

import { type EstudianteActividad }
from '../interfaces/EstudianteActividad';

import {
    alertaFechaInvalida,
    alertaActividadCreada,
    alertaActividadActualizada,
    alertaActividadEliminada,
    alertaErrorCrear,
    alertaErrorActualizar,
    alertaErrorEliminar,
    alertaMotivoEdicion,
    alertaConfirmarEliminacion
} from '../alerts/actividad/actividadAlerts';

import "../assets/css/actividad.css";

const Actividades = () => {

    const {
        actividades,
        loading,
        crearActividad,
        actualizarActividad,
        eliminarActividad,
        obtenerEstudiantesActividad
    } = useActividades();

    const { areas } = useAreas();

    const [busqueda, setBusqueda] = useState("");
    const [fechaBusquedaInicio, setFechaBusquedaInicio] = useState("");
    const [fechaBusquedaFin, setFechaBusquedaFin] = useState("");
    const [showCrear, setShowCrear] = useState(false);
    const [showEditar, setShowEditar] = useState(false);
    const [tab, setTab] = useState<TabActividades>("activas");

    const [showEstudiantes, setShowEstudiantes] = useState(false);
    const [actividadSeleccionada, setActividadSeleccionada] =
        useState<Actividad | null>(null);
    const [estudiantesActividad, setEstudiantesActividad] =
        useState<EstudianteActividad[]>([]);
    const [cargandoEstudiantes, setCargandoEstudiantes] = useState(false);
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [intentoEnvio, setIntentoEnvio] = useState(false);

    const [formActividad, setFormActividad] =
        useState<Partial<Actividad>>(estadoInicialFormulario);

    // =========================
    // FORMULARIO
    // =========================

    const botonDeshabilitado = false;

    // =========================
    // INPUTS DEL FORMULARIO
    // =========================

    const manejarCambioInput = (
        e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
    ) => {

        const { name, value } = e.target;

        const esCampoNumerico =
            name === 'puntos_actividad' ||
            name === 'cupos_actividad';

        const nuevoFormulario = {
            ...formActividad,
            [name]:
                name === 'id_area'
                    ? Number(value)
                    : esCampoNumerico
                        ? parsearNumeroInput(value)
                        : value
        };

        setFormActividad(nuevoFormulario);

        if (intentoEnvio) {
            const nuevosErrores =
                validarFormulario(nuevoFormulario, actividades);

            setErrors(nuevosErrores);
        }
    };

    // =========================
    // CAMBIO DEL AREA ESTRATEGICA
    // =========================

    const manejarCambioArea = (value: string) => {

        const nuevoFormulario = {
            ...formActividad,
            id_area: value === "" ? undefined : Number(value)
        };

        setFormActividad(nuevoFormulario);

        if (intentoEnvio) {
            const nuevosErrores =
                validarFormulario(nuevoFormulario, actividades);

            setErrors(nuevosErrores);
        }
    };

    // =========================
    // CREAR
    // =========================

    async function ejecutarCreacion(e: React.FormEvent) {

        e.preventDefault();

        setIntentoEnvio(true);

        const hoy = obtenerFechaHoy();

        if (
            formActividad.fecha_actividad &&
            formActividad.fecha_actividad < hoy
        ) {
            alertaFechaInvalida();
            return;
        }

        const errores =
            validarFormulario(formActividad, actividades);

        setErrors(errores);

        if (Object.keys(errores).length > 0) return;

        const resultado =
            await crearActividad(formActividad as Actividad);

        if (resultado.success) {

            setShowCrear(false);
            setFormActividad(estadoInicialFormulario);
            setErrors({});
            setIntentoEnvio(false);

            alertaActividadCreada();

        } else {

            alertaErrorCrear(
                String(resultado.mensaje)
            );
        }
    }

    // =========================
    // ACTUALIZAR
    // =========================

    async function ejecutarActualizacion(e: React.FormEvent) {

        e.preventDefault();

        if (!formActividad.id_actividad) return;

        setIntentoEnvio(true);

        const hoy = obtenerFechaHoy();

        if (
            formActividad.fecha_actividad &&
            formActividad.fecha_actividad < hoy
        ) {
            alertaFechaInvalida();
            return;
        }

        const errores =
            validarFormulario(formActividad, actividades);

        setErrors(errores);

        if (Object.keys(errores).length > 0) return;

        let motivo_cambio = "";

        if ((formActividad.inscritos ?? 0) > 0) {

            setShowEditar(false);

            const result = await alertaMotivoEdicion();

            if (!result.isConfirmed) {
                return;
            }

            motivo_cambio = result.value.trim();
        }

        const resultado = await actualizarActividad(
            formActividad.id_actividad,
            formActividad as Actividad,
            motivo_cambio
        );

        if (resultado.success) {

            setShowEditar(false);
            setErrors({});
            setIntentoEnvio(false);

            alertaActividadActualizada();

        } else {

            setShowEditar(false);
            setErrors({});
            setIntentoEnvio(false);

            alertaErrorActualizar(resultado.mensaje);
        }
    }

    // =========================
    // ELIMINAR
    // =========================

    async function ejecutarEliminacion(id: number) {

        const result = await alertaConfirmarEliminacion();

        if (!result.isConfirmed) return;

        const motivo_cambio = result.value;

        const resultado =
            await eliminarActividad(id, motivo_cambio);

        if (resultado.success) {
            alertaActividadEliminada();
        } else {
            alertaErrorEliminar(resultado.mensaje);
        }
    }

    // =========================
    // VER INSCRITOS
    // =========================

    async function abrirEstudiantes(actividad: Actividad) {

        setActividadSeleccionada(actividad);
        setEstudiantesActividad([]);
        setShowEstudiantes(true);
        setCargandoEstudiantes(true);

        const inscritos =
            await obtenerEstudiantesActividad(actividad.id_actividad);

        setEstudiantesActividad(inscritos);
        setCargandoEstudiantes(false);
    }

    // =========================
    // EDITAR
    // =========================

    const abrirFormularioEdicion = (actividad: Actividad) => {

        const fechaSoloDia =
            actividad.fecha_actividad.split('T')[0];

        setFormActividad({
            ...actividad,
            fecha_actividad: fechaSoloDia
        });

        setErrors({});
        setIntentoEnvio(false);
        setShowEditar(true);
    };

    // =========================
    // FILTRO
    // =========================

    const hoy = obtenerFechaHoy();

    const actividadesFiltradas = filtrarActividades(
        actividades,
        busqueda,
        fechaBusquedaInicio,
        fechaBusquedaFin
    );

    const esActividadActiva = (actividad: Actividad) => {

        const fecha =
            actividad.fecha_actividad?.split("T")[0];

        return !!fecha && fecha >= hoy;
    };

    const actividadesActivas =
        actividadesFiltradas.filter(esActividadActiva);

    const actividadesInactivas =
        actividadesFiltradas.filter(
            actividad => !esActividadActiva(actividad)
        );

    const actividadesVisibles =
        tab === "activas"
            ? actividadesActivas
            : actividadesInactivas;

    // =========================
    // LOADING
    // =========================

    if (loading && actividades.length === 0) {
        return (
            <div className="loading-state">
                Cargando...
            </div>
        );
    }

    // =========================
    // VISTA
    // =========================

    return (
        <section className="view-container">

            <ActividadHeader
                onNuevaActividad={() => {
                    setFormActividad(estadoInicialFormulario);
                    setErrors({});
                    setIntentoEnvio(false);
                    setShowEditar(false);
                    setShowCrear(true);
                }}
            />

            <section className="table-card">

                <header className="card-header">
                    <i className="fa-solid fa-list-check icon-blue"></i>
                    <h3>Listado de Actividades</h3>
                </header>

                <ActividadSearch
                    busqueda={busqueda}
                    setBusqueda={setBusqueda}
                    fecha={fechaBusquedaInicio}
                    setFecha={setFechaBusquedaInicio}
                    fechaFin={fechaBusquedaFin}
                    setFechaFin={setFechaBusquedaFin}
                />

                <ActividadTabs
                    tab={tab}
                    onChange={setTab}
                    totalActivas={actividadesActivas.length}
                    totalInactivas={actividadesInactivas.length}
                />

                <ActividadTable
                    actividades={actividadesVisibles}
                    onEdit={abrirFormularioEdicion}
                    onDelete={ejecutarEliminacion}
                    onVerEstudiantes={abrirEstudiantes}
                    mensajeVacio={
                        tab === "activas"
                            ? "No hay actividades activas para mostrar."
                            : "No hay actividades inactivas para mostrar."
                    }
                />

            </section>

            <ActividadModal
                showCrear={showCrear}
                showEditar={showEditar}
                formActividad={formActividad}
                errors={errors}
                areas={areas}
                botonDeshabilitado={botonDeshabilitado}
                onInputChange={manejarCambioInput}
                onAreaChange={manejarCambioArea}
                onClose={() => {
                    setShowCrear(false);
                    setShowEditar(false);
                    setErrors({});
                    setIntentoEnvio(false);
                }}
                onSubmit={
                    showCrear
                        ? ejecutarCreacion
                        : ejecutarActualizacion
                }
            />

            <ActividadEstudiantesModal
                show={showEstudiantes}
                actividad={actividadSeleccionada}
                estudiantes={estudiantesActividad}
                loading={cargandoEstudiantes}
                onClose={() => {
                    setShowEstudiantes(false);
                    setActividadSeleccionada(null);
                    setEstudiantesActividad([]);
                    setCargandoEstudiantes(false);
                }}
            />

        </section>
    );
};

export default Actividades;
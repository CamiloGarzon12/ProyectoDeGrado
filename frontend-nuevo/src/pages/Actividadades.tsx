import { useState } from 'react';

import { useActividades } from '../hooks/useActividades';
import { useAreas } from '../hooks/useAreas';

import { type Actividad } from '../interfaces/Actividad';

import { estadoInicialFormulario }
from '../constans/actividad/actividadInitialState';

import { validarFormulario }
from '../utils/actividad/actividadValidacion';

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

import { ActividadModal }
from '../modals/actividad/ActividadModal';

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
        eliminarActividad
    } = useActividades();

    const { areas } = useAreas();

    const [busqueda, setBusqueda] = useState("");
    const [fechaBusquedaInicio, setFechaBusquedaInicio] = useState("");
    const [fechaBusquedaFin, setFechaBusquedaFin] = useState("");
    const [showCrear, setShowCrear] = useState(false);
    const [showEditar, setShowEditar] = useState(false);
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [intentoEnvio, setIntentoEnvio] = useState(false);

    const [formActividad, setFormActividad] =
        useState<Partial<Actividad>>(estadoInicialFormulario);

    // =========================
    // FORM COMPLETO
    // =========================

    const botonDeshabilitado = false;

    // =========================
    // INPUTS
    // =========================

    const manejarCambioInput = (
        e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
    ) => {

        const { name, value } = e.target;

        const nuevoFormulario = {
            ...formActividad,
            [name]:
                name === 'id_area' ||
                name === 'puntos_actividad' ||
                name === 'cupos_actividad'
                    ? Number(value)
                    : value
        };
        console.log("CAMBIO:", name, value);
        console.log("NUEVO FORMULARIO:", nuevoFormulario);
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

            alertaActividadCreada();

            setShowCrear(false);
            setFormActividad(estadoInicialFormulario);
            setErrors({});
            setIntentoEnvio(false);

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

        const errores = validarFormulario(formActividad, actividades);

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
        const resultado = await actualizarActividad (
                formActividad.id_actividad,
                formActividad as Actividad, 
                motivo_cambio
            );

        if(resultado.success){
            setShowEditar(false);
            setErrors({});
            setIntentoEnvio(false);
            alertaActividadActualizada();

        }else{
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
        const resultado = await eliminarActividad(id, motivo_cambio);

        if (resultado.success) {
            alertaActividadEliminada();
        } else {
            alertaErrorEliminar(resultado.mensaje);

        }
    }
    // =========================
    // EDITAR
    // =========================

    const abrirFormularioEdicion = (actividad: Actividad) => {

        const fechaSoloDia = actividad.fecha_actividad.split('T')[0];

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

    const actividadesFiltradas =
        filtrarActividades(actividades, busqueda, fechaBusquedaInicio, fechaBusquedaFin);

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

                <ActividadTable
                    actividades={actividadesFiltradas}
                    onEdit={abrirFormularioEdicion}
                    onDelete={ejecutarEliminacion}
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

        </section>
    );
};

export default Actividades;
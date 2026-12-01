import { useState } from 'react';

import { useCriteriosPuntuacion } from '../hooks/useCriterioPuntuacion';
import { type CriterioPuntuacion } from '../interfaces/CriterioPuntuacion';
import { CriterioPuntuacionRow } from '../components/CriterioPuntuacionRow';

import { CriterioModal } from '../modals/criterio/CriterioModal';
import { parsearNumeroInput } from '../utils/numeros/numeroInput';

import Swal from 'sweetalert2';

import "../assets/css/criterioPuntuacion.css";
import { 
    alertaMotivoCambio,
    alertaConfirmarEliminacion,
    alertaCriterioEliminado,
    alertaErrorEliminar,
    alertaErrorActualizar,
    alertaCriterioActualizado,
    alertaCriterioCreado,
    alertaMotivoEliminacion
 } from '../alerts/criterioPuntuacion/criterioPuntuacionAlerts';

const Criterios = () => {

    const {
        criterios,
        crearCriterio,
        actualizarCriterio,
        eliminarCriterio
    } = useCriteriosPuntuacion();

    const [busqueda, setBusqueda] = useState("");

    const [showCrear, setShowCrear] = useState(false);
    const [showEditar, setShowEditar] = useState(false);

    const [errors, setErrors] =
        useState<Record<string, string>>({});

    const estadoInicialFormulario = {
        nombre: "",
        descripcion: "",
        puntos: 0
    };

    const [formData, setFormData] =
        useState<Partial<CriterioPuntuacion>>(estadoInicialFormulario);

    // =========================
    // VALIDACIÓN
    // =========================

    const validarFormulario = (data: Partial<CriterioPuntuacion>) => {

        const nuevosErrores: Record<string, string> = {};

        if (!data.nombre?.trim()) {
            nuevosErrores.nombre = "El nombre es obligatorio";
        } else if (data.nombre.length < 3) {
            nuevosErrores.nombre = "Mínimo 3 caracteres";
        } else if (data.nombre.length > 80) {
            nuevosErrores.nombre = "Máximo 80 caracteres";
        }

        if (!data.descripcion?.trim()) {
            nuevosErrores.descripcion = "La descripción es obligatoria";
        } else if (data.descripcion.length > 300) {
            nuevosErrores.descripcion = "Máximo 300 caracteres";
        }

        if (data.puntos == null || data.puntos <= 0) {
            nuevosErrores.puntos = "Los puntos deben ser mayores a 0";
        }

        const duplicado = criterios.some(c =>
            c.nombre.trim().toLowerCase() === data.nombre?.trim().toLowerCase() &&
            c.descripcion.trim().toLowerCase() === data.descripcion?.trim().toLowerCase() &&
            c.puntos === data.puntos &&
            c.id_criterio !== data.id_criterio
        );

        if (duplicado) {
            nuevosErrores.nombre = "Ya existe un criterio igual";
        }

        return nuevosErrores;
    };

    // =========================
    // INPUTS
    // =========================

    const manejarCambioInput = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {

        const { name, value } = e.target;

        setFormData({
            ...formData,
            [name]: name === "puntos" ? parsearNumeroInput(value) : value
        });

        if (errors[name]) {
            setErrors({
                ...errors,
                [name]: ""
            });
        }
    };

    // =========================
    // CREAR
    // =========================

    async function ejecutarCreacion(e: React.FormEvent) {
        e.preventDefault();

        const errores = validarFormulario(formData);
        setErrors(errores);

        if (Object.keys(errores).length > 0) return;

        const resultado = await crearCriterio(formData as CriterioPuntuacion);

        if (resultado.success) {

            // CERRAR PRIMERO Y LUEGO AVISAR (si no, la alerta queda detras del modal)
            setShowCrear(false);
            setFormData(estadoInicialFormulario);
            setErrors({});
            await alertaCriterioCreado();

        } else {

            Swal.fire({
                icon: "error",
                title: "Error",
                text: "No fue posible crear el criterio"
            });
        }
    }

    // =========================
    // ACTUALIZAR
    // =========================

    async function ejecutarActualizacion(e: React.FormEvent) {
        e.preventDefault();

        if (!formData.id_criterio) return;

        const errores = validarFormulario(formData);
        setErrors(errores);

        if (Object.keys(errores).length > 0) return;


        let resultado =
            await actualizarCriterio(
                formData.id_criterio,
                formData as CriterioPuntuacion,
                ""
            );

        if(!resultado.success && resultado.requiereMotivo){
            setShowEditar(false);
            const motivo = await alertaMotivoCambio();
            if (!motivo.isConfirmed) return;

            resultado = await actualizarCriterio (
                formData.id_criterio,
                formData as CriterioPuntuacion,
                motivo.value.trim()
            );
        }

        if (resultado.success) {
            setShowEditar(false);
            await alertaCriterioActualizado(resultado.mensaje);
            setErrors({});

        } else {    
            await alertaErrorActualizar(resultado.mensaje);

        }

    }

    // =========================
    // ELIMINAR
    // =========================

    async function ejecutarEliminacion(id: number) {

        const result = await alertaConfirmarEliminacion();
        if (!result.isConfirmed) return;
        
        let resultado = await eliminarCriterio(id, "");
        if(!resultado.success && resultado.requiereMotivo){
            
            const motivo = await alertaMotivoEliminacion();
            if(!motivo.isConfirmed) return;

            resultado = await eliminarCriterio(id, motivo.value.trim());

        }


        if (resultado.success) {
            await alertaCriterioEliminado();

        } else {    
            await alertaErrorEliminar(resultado.mensaje);

        }
    }

    // =========================
    // EDITAR
    // =========================

    const abrirFormularioEdicion = (criterio: CriterioPuntuacion) => {

        setFormData(criterio);
        setShowEditar(true);
    };
    // =========================
    // FILTRO
    // =========================

    const criteriosFiltrados =
        criterios.filter(c =>
            c.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
            c.descripcion.toLowerCase().includes(busqueda.toLowerCase())
        );

    return (
        <section className="view-container">

            {/* HEADER */}
            <header className="view-header">

                <div className="titles">

                    <h2 className="main-title">
                        Criterios de puntuación
                    </h2>

                    <p className="sub-title">
                        Gestione criterios de puntuación institucional
                    </p>

                </div>

                <button
                    className="btn-primary"
                    onClick={() => {
                        setFormData(estadoInicialFormulario);
                        setErrors({});
                        setShowCrear(true);
                    }}
                >
                    <i className="fa-solid fa-plus"></i>
                    Nuevo Criterio
                </button>

            </header>

           

            {/* TABLA */}
            <section className="table-card">

                {/* BUSCADOR */}
                <section className="search-bar-container">

                    <div className="search-wrapper">

                        <div className="input-with-icon">

                            <i className="fa-solid fa-magnifying-glass search-icon"></i>

                            <input
                                type="text"
                                placeholder="Buscar criterio..."
                                value={busqueda}
                                onChange={(e) => setBusqueda(e.target.value)}
                            />

                        </div>

                    </div>

                </section>        
                <div className="table-wrapper">

                    <table className="data-table criterio-table">

                        <thead>
                            <tr>
                                <th>Nombre</th>
                                <th>Descripción</th>
                                <th>Puntos</th>
                                <th>Acciones</th>
                            </tr>
                        </thead>

                        <tbody>
                            {criteriosFiltrados.map(c => (
                                <CriterioPuntuacionRow
                                    key={c.id_criterio}
                                    criterio={c}
                                    onEdit={abrirFormularioEdicion}
                                    onDelete={ejecutarEliminacion}
                                />
                            ))}
                        </tbody>

                    </table>

                </div>

            </section>

            {/* MODAL */}
            <CriterioModal
                showCrear={showCrear}
                showEditar={showEditar}
                formData={formData}
                errors={errors}
                onInputChange={manejarCambioInput}

                onClose={() => {
                    setShowCrear(false);
                    setShowEditar(false);
                    setErrors({});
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

export default Criterios;
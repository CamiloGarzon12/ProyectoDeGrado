import { useState } from "react";

import { useRedenciones }from "../hooks/useRendencion";
import {estadoInicialRedencion} from "../constans/redencion/redencionInitialState";
import {validarRedencion} from "../utils/redencion/redencionValidacion";

import {
    alertaBusquedaExitosa,
    alertaCodigoInvalido,
    alertaErrorBusqueda,
    alertaRedencionCreada
} from "../alerts/redencion/redencionAlerts";

import {RedencionHeader} from "../sections/redencion/RedencionHeader";
import {RedencionSearch} from "../sections/redencion/RedencionSearch";
import {RedencionTable} from "../sections/redencion/RedencionTable";
import {RedencionModal} from "../modals/redencion/RedencionModal";

import "../assets/css/rendencion.css";

const Redenciones = () => {

    const {
        redenciones,
        productos,
        estudianteActual,
        filtroEstudiante,
        setFiltroEstudiante,
        buscarEstudiante,
        crearRedencion,
        setEstudianteActual
    } = useRedenciones();

    const [codigoBusqueda, setCodigoBusqueda] = useState("");
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [errors, setErrors] = useState<Record<string, string>>({});
    const hoy = new Date().toISOString().split('T')[0];
    const [formData, setFormData] = useState(estadoInicialRedencion);

    const [fechaInicio, setFechaInicio] = useState<string>("");
    const [fechaFin, setFechaFin] = useState<string>("");

    // =========================
    // CERRAR Y LIMPIAR
    // =========================

    const closeAndReset = () => {

        setIsModalOpen(false);
        setEstudianteActual(null);
        setCodigoBusqueda("");
        setFormData(estadoInicialRedencion);

        setErrors({});
    };

    // =========================
    // BUSCAR ESTUDIANTE
    // =========================

    const handleBuscar = async () => {

        if (!codigoBusqueda.trim()) {

            setErrors(prev => ({
                ...prev,
                codigo: "Ingrese un código"
            }));

            return;
        }

        try {

            const estudiante =
                await buscarEstudiante(
                    codigoBusqueda
                );

            if (!estudiante) {

                setEstudianteActual(null);

                setErrors(prev => ({
                    ...prev,
                    codigo:
                        "El código ingresado no existe"
                }));

                alertaCodigoInvalido();

                return;
            }

            setErrors(prev => ({
                ...prev,
                codigo: "",
                formulario: ""
            }));

            alertaBusquedaExitosa(
                estudiante.nombre_estudiante
            );

        } catch (error) {

            console.error(error);

            setEstudianteActual(null);

            setErrors(prev => ({
                ...prev,
                codigo:
                    "No se pudo realizar la búsqueda"
            }));

            alertaErrorBusqueda();
        }
    };

    // =========================
    // SUBMIT
    // =========================

    const handleSubmit = async (
        e: React.FormEvent
    ) => {

        e.preventDefault();

        // =========================
        // VALIDAR CÓDIGO
        // =========================

        if (!codigoBusqueda.trim()) {

            setErrors({
                codigo: "Ingrese un código",
                formulario:
                    "Faltan campos obligatorios"
            });

            return;
        }

        // =========================
        // VALIDACIONES GENERALES
        // =========================

        const errores =
            validarRedencion(
                codigoBusqueda,
                estudianteActual,
                formData
            );
            console.log("formData:", formData);
            console.log("Errores validación:", errores);
        if (
            Object.keys(errores).length > 0
        ) {
             console.log("ENTRÓ AL RETURN DE ERRORES");
            setErrors({
                ...errores,
                formulario:
                    "Faltan campos obligatorios"
            });

            return;
        }
        console.log("PASÓ VALIDACIÓN");
        // =========================
        // BUSCAR PRODUCTO
        // =========================

        const productoSeleccionado =
            productos.find(
                (p) =>
                    p.id_producto ===
                    formData.id_producto
            );

        if (!productoSeleccionado) {

            setErrors({
                formulario:
                    "Producto no encontrado"
            });

            return;
        }

        // =========================
        // VALIDAR SI YA REDIMIÓ
        // =========================

        const yaRedimio =
            redenciones.some(
                (r) =>
                    r.id_estudiante ===
                    estudianteActual?.id_estudiante &&
                    r.id_producto ===
                    formData.id_producto
            );

        if (yaRedimio) {

            setErrors({
                formulario:
                    "El estudiante ya redimió este producto"
            });

            return;
        }

        // =========================
        // VALIDAR PUNTOS
        // =========================

        if (
            estudianteActual?.puntos_acumulados <
            productoSeleccionado.puntos_requeridos
        ) {

            setErrors({
                formulario:
                    "No tiene puntos suficientes"
            });

            return;
        }

        // =========================
        // VALIDAR STOCK
        // =========================

        if (
            productoSeleccionado.stock_producto <= 0
        ) {

            setErrors({
                formulario:
                    "Producto agotado"
            });

            return;
        }

        // =========================
        // CREAR REDENCIÓN
        // =========================

        const resultado =
            await crearRedencion(
                formData.id_producto
            );


        console.log(
            "RESULTADO CREAR REDENCION:",
            resultado
        );


        if (resultado.success) {

            console.log("Puntos antes:", resultado.puntosAntes);
            console.log("Puntos usados:", resultado.puntosUsados);
            console.log("Puntos después:", resultado.puntosDespues);
            alertaRedencionCreada();


            closeAndReset();


        } else {


            setErrors({

                formulario:
                    resultado.mensaje

            });


        }
    }

   

    return (

        <section className="view-container">

            <RedencionHeader
                onNuevaRedencion={() =>
                    setIsModalOpen(true)
                }
            />

            <section className="rd-card-table">

                <header className="card-header">

                    <i className="fa-solid fa-list-check rd-header-icon"></i>

                    <h3 className="rd-header-title">

                        Listado de Redenciones

                    </h3>

                </header>

                <RedencionSearch
                    filtroEstudiante={filtroEstudiante}
                    setFiltroEstudiante={setFiltroEstudiante}
                    fechaInicio={fechaInicio}
                    setFechaInicio={setFechaInicio}
                    fechaFin={fechaFin}
                    setFechaFin={setFechaFin}
                />

                <div className="rd-table-scroll">

                    <RedencionTable
                        redenciones={redenciones}
                        filtroEstudiante={filtroEstudiante}
                        fechaInicio={fechaInicio}
                        fechaFin={fechaFin}
                    />

                </div>

            </section>

            <RedencionModal
                isModalOpen={isModalOpen}
                codigoBusqueda={codigoBusqueda}
                setCodigoBusqueda={setCodigoBusqueda}
                estudianteActual={estudianteActual}

                productos={
                    productos.filter((producto) => {

                        // VALIDAR SI YA REDIMIÓ
                        const yaRedimio =
                            redenciones.some(
                                (r) =>
                                    r.id_estudiante ===
                                    estudianteActual?.id_estudiante &&
                                    r.id_producto ===
                                    producto.id_producto
                            );

                        // SOLO MOSTRAR LOS QUE NO HA REDIMIDO
                        return !yaRedimio;
                    })
                }

                formData={formData}
                setFormData={setFormData}
                errors={errors}
                setErrors={setErrors}
                hoy={hoy}
                onClose={closeAndReset}
                onBuscar={handleBuscar}
                onSubmit={handleSubmit}
            />

        </section>
    );
};

export default Redenciones;
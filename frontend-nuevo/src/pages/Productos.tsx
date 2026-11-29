import { useState } from "react";
import { useProductos }from "../hooks/useProducto";

import { type Producto }from "../interfaces/Producto";

import {estadoInicialProducto} from "../constans/producto/productoInitialState";
import {validarProducto} from "../utils/producto/productoValidacion";

import {
    alertaProductoCreado,
    alertaProductoActualizado,
    alertaProductoEliminado,
    alertaMotivoCambio,
    alertaErrorActualizar,
    alertaErrorEliminar,
    alertaConfirmarEliminar
} from "../alerts/producto/productoAlerts";

import {ProductoHeader} from "../sections/producto/ProductoHeader";
import {ProductoCatalogo} from "../sections/producto/ProductoCatalogo";
import {ProductoModal} from "../modals/producto/ProductoModal";
import "../assets/css/producto.css";

const Productos = () => {

    const {
        productos,
        crearProducto,
        actualizarProducto,
        eliminarProducto
    } = useProductos();

    const [showCrear, setShowCrear] = useState(false);
    const [showEditar, setShowEditar] = useState(false);
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [formData, setFormData] = useState<Producto>(estadoInicialProducto);
    const [busqueda, setBusqueda] = useState("");

    // =========================
    // CREAR
    // =========================

    async function handleSubmit( e: React.FormEvent) {
        e.preventDefault();

        const nuevosErrores = validarProducto(formData, false);
        setErrors(nuevosErrores);

        if (Object.keys(nuevosErrores).length > 0) return;

        const ok =
            await crearProducto(formData);

        if (ok) {

            // CERRAR PRIMERO Y LUEGO AVISAR
            setShowCrear(false);
            setErrors({});
            setFormData(estadoInicialProducto);

            alertaProductoCreado();
        }
    }

    // =========================
    // ABRIR EDICIÓN
    // =========================

    function abrirEdicion(producto: Producto) {

        setFormData(producto);
        setErrors({});
        setShowEditar(true);
    }

    // =========================
    // ACTUALIZAR
    // =========================

    async function handleUpdate(e: React.FormEvent) {
        e.preventDefault();

        if (!formData.id_producto)
            return;

        const nuevosErrores = validarProducto(formData, true);
        setErrors(nuevosErrores);

        if (Object.keys(nuevosErrores).length > 0) return;
        

        let res = await actualizarProducto(
            formData.id_producto,
            formData,
            ""
        );
        
        if(!res.success && res.requiereMotivo){

            setShowEditar(false);

            const motivo = await alertaMotivoCambio();
            if(!motivo.isConfirmed)
                return;
            
            res = await actualizarProducto(
                formData.id_producto,
                formData,
                motivo.value.trim()
            );
        }


        if (res.success) {

            // CERRAR PRIMERO Y LUEGO AVISAR
            setShowEditar(false);
            setErrors({});

            alertaProductoActualizado();

        } else {

            alertaErrorActualizar(res.message);
        }
    }

    // =========================
    // ELIMINAR
    // =========================

    async function confirmarEliminar(id: number) {

        const result = await alertaConfirmarEliminar();
        if (!result.isConfirmed) return;

        let res = await eliminarProducto(id, "");

        if (!res?.success && res.requiereMotivo) {
            const motivo = await alertaMotivoCambio();
            if (!motivo.isConfirmed) return;

            res = await eliminarProducto(
                id,
                motivo.value.trim()
            );
        }

        if(res.success){
            alertaProductoEliminado();

        }else{
            alertaErrorEliminar(res.message)
        }

        
    }

    const productosFiltrados = productos.filter((producto) =>
        producto.nombre_producto.toLowerCase().includes(busqueda.toLowerCase())
    );

    return (

        <section className="view-container">

            <ProductoHeader
                onNuevoProducto={() => {

                    setErrors({});

                    setFormData(estadoInicialProducto);

                    setShowEditar(false);
                    setShowCrear(true);
                }}
            />

            <ProductoCatalogo
                productos={productosFiltrados}
                busqueda={busqueda}
                setBusqueda={setBusqueda}
                onEdit={abrirEdicion}
                onDelete={confirmarEliminar}
            />

            <ProductoModal
                showCrear={showCrear}
                showEditar={showEditar}
                formData={formData}
                errors={errors}
                setFormData={setFormData}
                onClose={() => {

                    setShowCrear(false);

                    setShowEditar(false);

                    setErrors({});
                }}
                onSubmit={
                    showCrear
                        ? handleSubmit
                        : handleUpdate
                }
            />

        </section>
    );
};

export default Productos;
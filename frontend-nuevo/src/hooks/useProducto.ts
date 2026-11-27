import { API_URL } from "../constans/api";
import { useEffect, useState } from "react";
import { type Producto } from "../interfaces/Producto";

export const useProductos = () => {

    const [productos, setProductos] = useState<Producto[]>([]);

    async function obtenerProductos() {
        try {
            const response = await fetch(
                `${API_URL}/productos`
            );

            const data =
                await response.json();

            setProductos(data);

        } catch (error) {
            console.error(error);
        }
    }

    useEffect(() => {
        obtenerProductos();
    }, []);

    
    async function crearProducto(producto: Producto) {

    try {

        const formData = new FormData();

        formData.append(
            "nombre_producto",
            producto.nombre_producto
        );

        formData.append(
            "descripcion_producto",
            producto.descripcion_producto
        );

        formData.append(
            "puntos_requeridos",
            producto.puntos_requeridos.toString()
        );

        formData.append(
            "stock_producto",
            producto.stock_producto.toString()
        );

        if (
            producto.imagen_producto &&
            producto.imagen_producto instanceof File
        ) {

            formData.append(
                "imagen_producto",
                producto.imagen_producto
            );
        }

        const response = await fetch(
            `${API_URL}/productos`,
            {
                method: "POST",
                body: formData
            }
        );

        if (response.ok) {

            obtenerProductos();
            return true;
        }

        return false;

    } catch (error) {

        console.error(error);
        return false;
    }
}

    async function actualizarProducto(id: number,producto: Producto, motivo_cambio: string) {

        try {

            const formData = new FormData();

            formData.append(
                "nombre_producto",
                producto.nombre_producto
            );

            formData.append(
                "descripcion_producto",
                producto.descripcion_producto
            );

            formData.append(
                "puntos_requeridos",
                producto.puntos_requeridos.toString()
            );

            formData.append(
                "stock_producto",
                producto.stock_producto.toString()
            );

            formData.append(
                "motivo_cambio",
                motivo_cambio
            );

            if (
                producto.imagen_producto &&
                producto.imagen_producto instanceof File
            ) {

                formData.append(
                    "imagen_producto",
                    producto.imagen_producto
                );
            }   

            const response = await fetch(
                `${API_URL}/productos/${id}`,
                {
                    method: "PUT",
                    body: formData
                }
            );

            const data = await response.json();

            if (!response.ok) {
                return {
                    success: false,
                    requiereMotivo: data.requiereMotivo || false,
                    message: data.mensaje
                };
            }

            obtenerProductos();

            return {
                success: true,
                requiereMotivo: false,
                message: data.mensaje,
            };

        } catch (error) {

            console.error(error);

            return {
                success: false,
                requiereMotivo: false,
                message: "Error de conexión"
            };
        }
    }

async function eliminarProducto(id: number, motivo_cambio: string = "") {
    try {

        const response = await fetch(
            `${API_URL}/productos/${id}`,
            {
                method: "DELETE",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    motivo_cambio
                })
            }
        );

        const data = await response.json();

        if (!response.ok) {
            return {
                success: false,
                requiereMotivo: data.requiereMotivo || false,
                message: data.mensaje
            };
        }

        setProductos(
            productos.filter(p => p.id_producto !== id)
        );

        return {
            success: true,
            requiereMotivo: false,
            message: data.mensaje
        };

    } catch (error) {
        console.error(error);
        return {
            success: false,
            requiereMotivo: false,
            message: "Error de red"
        };
    }
}

    return {
        productos,
        crearProducto,
        actualizarProducto,
        eliminarProducto
    };
};
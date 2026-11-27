import { API_URL } from "../constans/api";
import { useEffect, useState, useMemo } from "react";
import { type Redencion } from "../interfaces/Rendencion";

export const useRedenciones = () => {

    const [redenciones, setRedenciones] =
        useState<Redencion[]>([]);

    const [estudiantes, setEstudiantes] =
        useState<any[]>([]);

    const [estudianteActual, setEstudianteActual] =
        useState<any>(null);

    const [productos, setProductos] =
        useState<any[]>([]);

    const [filtroEstudiante, setFiltroEstudiante] =
        useState("");

    useEffect(() => {

        cargarDatosIniciales();

    }, []);

    // FILTRAR TABLA
    const redencionesFiltradas = useMemo(() => {

        return redenciones.filter(r =>

            r.nombre_estudiante
                ?.toLowerCase()
                .includes(
                    filtroEstudiante.toLowerCase()
                )

            ||

            r.codigo_estudiante
                ?.toString()
                .includes(filtroEstudiante)

        );

    }, [redenciones, filtroEstudiante]);



    // =========================
    // CARGAR DATOS
    // =========================
    async function cargarDatosIniciales() {

        try {

            const resRed =
                await fetch(
                    `${API_URL}/redenciones`
                );

            if (resRed.ok) {

                setRedenciones(
                    await resRed.json()
                );
            }

            const resEst =
                await fetch(
                    `${API_URL}/estudiantes`
                );

            if (resEst.ok) {

                setEstudiantes(
                    await resEst.json()
                );
            }

        } catch (error) {

            console.error(
                "Error al cargar datos iniciales:",
                error
            );
        }
    }



    // =========================
    // BUSCAR ESTUDIANTE
    // =========================
    async function buscarEstudiante(
        codigo: string
    ) {

        try {

            const encontrado =
                estudiantes.find(

                    est =>
                        est.codigo_estudiante
                            .toString() ===
                        codigo.toString()
                );

            // SI NO EXISTE
            if (!encontrado) {

                setEstudianteActual(null);

                setProductos([]);

                return null;
            }

            // GUARDAR ESTUDIANTE
            setEstudianteActual(encontrado);

            // SINCRONIZAR BUSCADOR
            setFiltroEstudiante(
                encontrado.codigo_estudiante.toString()
            );

            // CARGAR PRODUCTOS
            await cargarProductosDisponibles(
                encontrado.puntos_acumulados
            );

            // RETORNAR ESTUDIANTE
            return encontrado;

        } catch (error) {

            console.error(
                "Error al buscar estudiante:",
                error
            );

            setEstudianteActual(null);

            setProductos([]);

            return null;
        }
    }



    // =========================
    // PRODUCTOS DISPONIBLES
    // =========================
    async function cargarProductosDisponibles(
        puntos: number
    ) {

        try {

            const res =
                await fetch(
                    `${API_URL}/redenciones/productos/${puntos}`
                );

            if (res.ok) {

                setProductos(
                    await res.json()
                );
            }

        } catch (error) {

            console.error(
                "Error al cargar productos:",
                error
            );
        }
    }



    // =========================
    // CREAR REDENCION
    // =========================
    async function crearRedencion(
    id_producto: number
) {

    if (!estudianteActual) {

        return {
            success: false,
            mensaje: "No hay estudiante seleccionado"
        };
    }


    try {

        const res = await fetch(
            `${API_URL}/redenciones`,
            {
                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({

                    id_estudiante:
                        estudianteActual.id_estudiante,

                    id_producto:
                        id_producto

                })
            }
        );


        const data = await res.json();

        console.log(
            "Respuesta backend redención:",
            JSON.stringify(data, null, 2)
        );

        console.log("DATA REAL DEL BACKEND:", data);
        console.log("ANTES:", data.puntosAntes);
        console.log("USADOS:", data.puntosUsados);
        console.log("DESPUES:", data.puntosDespues);

        if (res.ok) {


            await cargarDatosIniciales();


            return {
                success: true,
                mensaje:
                    data.mensaje,
                    puntosAntes: data.puntosAntes,
                    puntosUsados: data.puntosUsados,
                    puntosDespues: data.puntosDespues
            };

        }


        return {

            success: false,
            mensaje:
                data.mensaje ||
                "No se pudo realizar la redención"

        };


    } catch (error) {


        console.error(
            "Error crear redención:",
            error
        );


        return {

            success: false,
            mensaje:
                "Error de conexión con el servidor"

        };

    }
}


    return {

        redenciones:
            redencionesFiltradas,

        estudianteActual,

        productos,

        filtroEstudiante,

        setFiltroEstudiante,

        buscarEstudiante,

        crearRedencion,

        setEstudianteActual
    };
};
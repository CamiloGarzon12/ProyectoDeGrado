import { API_URL } from "../constans/api";
import { useEffect, useState } from "react";

import {
    type ResumenDashboard,
    type TopEstudiante,
    type AreaMasActiva,
    type ProductoMasRedimido,
    type UltimaActividad
} from "../interfaces/Dashboard";


export function useDashboard() {

    const [resumen, setResumen] = useState<ResumenDashboard | null>(null);
    const [topEstudiantes, setTopEstudiantes] = useState<TopEstudiante[]>([]);
    const [areaMasActiva, setAreaMasActiva] = useState<AreaMasActiva | null>(null);
    const [productosMasRedimidos, setProductosMasRedimidos] = useState<ProductoMasRedimido[]>([]);
    const [ultimaActividad, setUltimaActividad] = useState<UltimaActividad | null>(null);
    const [loading, setLoading] = useState(true);


    const cargarDashboard = async () => {
        setLoading(true);
        try {

            const [
                resResumen,
                resTop,
                resArea,
                resProductos,
                resActividad
            ] = await Promise.all([

                fetch(`${API_URL}/dashboard/resumen`),
                fetch(`${API_URL}/dashboard/top-estudiantes`),
                fetch(`${API_URL}/dashboard/area-mas-activa`),
                fetch(`${API_URL}/dashboard/productos-mas-redimidos`),
                fetch(`${API_URL}/dashboard/ultima-actividad`)
            ]);


            if (resResumen.ok) {
                setResumen(await resResumen.json());
            }

            if (resTop.ok) {
                setTopEstudiantes(await resTop.json());
            }

            if (resArea.ok) {
                setAreaMasActiva(await resArea.json());
            }

            if (resProductos.ok) {
                setProductosMasRedimidos(await resProductos.json());
            }

            if (resActividad.ok) {
                setUltimaActividad(await resActividad.json());
            }

        } catch (error) {

            console.error(
                "Error cargando dashboard:",
                error
            );

        } finally {

            setLoading(false);
        }
    };


    useEffect(() => {
        cargarDashboard();
    }, []);


    return {
        resumen,
        topEstudiantes,
        areaMasActiva,
        productosMasRedimidos,
        ultimaActividad,
        loading,
        refetch: cargarDashboard
    };
}
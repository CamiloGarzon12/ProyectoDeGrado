import { API_URL } from "../constans/api";
import { useState, useEffect } from "react";
import { type ReporteExcel } from '../interfaces/Reporte';
import { type Estudiante } from '../interfaces/Estudiante';

export function useReportes() {

    const [estudiantes, setEstudiantes] = useState<Estudiante[]>([]);

    async function cargarEstudiantes() {
        try {
            const response = await fetch(`${API_URL}/estudiantes`);
            if (response.ok) {
                setEstudiantes(await response.json());
            }
        } catch (error) {
            console.error("Error al cargar estudiantes:", error);
        }
    }

    useEffect(() => {
        cargarEstudiantes();
    }, []);

    const obtenerReporte = async(
        facultad: string,
        programa: string,
        area: string
    ):Promise<ReporteExcel> => {

        const params = new URLSearchParams();

        if(facultad && facultad !== "Todas"){
            params.append("facultad", facultad);
        }

        if(programa && programa !== "Todos"){
            params.append("programa", programa);
        }

        if(area && area !== "Todas"){
            params.append("area", area);
        }

        const response = await fetch(`${API_URL}/reportes/excel?${params.toString()}`);
            if (!response.ok) {
                throw new Error("Error al obtener el reporte");
            }

            const data: ReporteExcel = await response.json();
            return data;
    };
    
    return { 
        obtenerReporte,
        estudiantes
    };
}
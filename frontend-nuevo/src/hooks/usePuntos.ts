import { API_URL } from "../constans/api";
import { useEffect, useState } from "react";
import { type Estudiante } from "../interfaces/Estudiante";

export const usePuntos = () => {

    const [estudiantes, setEstudiantes] = useState<Estudiante[]>([]);
    const [estudianteActual, setEstudianteActual] = useState<Estudiante | null>(null);
    const [participaciones, setParticipaciones] = useState<any[]>([]);
    const [totalDescontados, setTotalDescontados] = useState<number>(0);

    useEffect(() => {
        cargarDatos();
    }, []);

    async function cargarDatos() {
        try {
            const resEstudiantes =
                await fetch(`${API_URL}/estudiantes`);

            setEstudiantes(await resEstudiantes.json());

        } catch (error) {
            console.error("Error al cargar datos:", error);
        }
    }


    async function buscarEstudiante(codigo: string) {

        const encontrado = estudiantes.find(est => String(est.codigo_estudiante) === String(codigo));

        if (!encontrado) {
            setEstudianteActual(null);
            setParticipaciones([]);
            setTotalDescontados(0);
            return null;
        }

        setEstudianteActual(encontrado);

        try {
            const res = await fetch(
                `${API_URL}/participaciones/estudiante/${encontrado.id_estudiante}`
            );

            if (!res.ok) {
                setParticipaciones([]);
                return encontrado;
            }

            const data = await res.json();

            setParticipaciones(data);

        } catch (error) {
            console.error(
                "Error al cargar participaciones:",
                error
            );

            setParticipaciones([]);
        }

        try {
            const resRedenciones = await fetch(`${API_URL}/redenciones`);

            if (!resRedenciones.ok) {
                setTotalDescontados(0);
                return encontrado;
            }

            const redenciones = await resRedenciones.json();

            const descontados = redenciones
                .filter((r: any) => Number(r.id_estudiante) === Number(encontrado.id_estudiante))
                .reduce((acum: number, r: any) => acum + Number(r.puntos_usados || 0), 0);

            setTotalDescontados(descontados);

        } catch (error) {
            console.error(
                "Error al cargar redenciones:",
                error
            );

            setTotalDescontados(0);
        }

        return encontrado;
    }


    return {
        estudiantes,
        participaciones,
        estudianteActual,
        totalDescontados,
        buscarEstudiante
    };
};
import { API_URL } from "../constans/api";
import { useEffect, useState } from "react";
import { type Estudiante } from "../interfaces/Estudiante";

function obtenerInicioSemestreActual(): Date {
    const hoy = new Date();
    const anio = hoy.getFullYear();
    const mesInicio = hoy.getMonth() < 6 ? 0 : 6;
    return new Date(anio, mesInicio, 1, 0, 0, 0, 0);
}

function obtenerProximoReinicio(): Date {
    const hoy = new Date();
    const anio = hoy.getFullYear();
    if (hoy.getMonth() < 6) {
        return new Date(anio, 6, 1, 0, 0, 0, 0);
    }
    return new Date(anio + 1, 0, 1, 0, 0, 0, 0);
}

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

        const encontrado = estudiantes.find(
            est => String(est.codigo_estudiante) === String(codigo)
        );

        if (!encontrado) {
            setEstudianteActual(null);
            setParticipaciones([]);
            setTotalDescontados(0);
            return null;
        }

        setEstudianteActual(encontrado);

        const inicioSemestre = obtenerInicioSemestreActual();
        const proximoReinicio = obtenerProximoReinicio();

        console.log("ESTADO DEL SEMESTRE:", {
            hoy: new Date().toLocaleDateString(),
            puntosValidosDesde: inicioSemestre.toLocaleDateString(),
            proximoReinicioACero: proximoReinicio.toLocaleDateString()
        });

        try {
            const res = await fetch(
                `${API_URL}/participaciones/estudiante/${encontrado.id_estudiante}`
            );

            if (!res.ok) {
                setParticipaciones([]);
            } else {
                const data = await res.json();

                const participacionesVigentes = data.filter((p: any) => {
                    const fechaRaw = p.fecha || p.fecha_actividad || p.fecha_participacion || p.created_at;
                    
                    if (!fechaRaw) {
                        console.warn("Participación sin fecha:", p);
                        return true;
                    }

                    const fechaParticipacion = new Date(fechaRaw);
                    const esVigente = fechaParticipacion >= inicioSemestre;

                    console.log("DIAGNÓSTICO PARTICIPACIÓN:", {
                        actividad: p.nombre_actividad,
                        fechaParticipacion: fechaParticipacion.toLocaleDateString(),
                        puntosValidosDesde: inicioSemestre.toLocaleDateString(),
                        proximoReinicioACero: proximoReinicio.toLocaleDateString(),
                        cuentaParaEsteSemestre: esVigente
                    });

                    return esVigente;
                });

                setParticipaciones(participacionesVigentes);
            }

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
            } else {
                const redenciones = await resRedenciones.json();

                const descontados = redenciones
                    .filter((r: any) => {
                        const esEstudiante = Number(r.id_estudiante) === Number(encontrado.id_estudiante);
                        if (!esEstudiante) return false;

                        const fechaRaw = r.fecha || r.fecha_redencion || r.created_at;
                        
                        if (!fechaRaw) {
                            console.warn("Redención sin fecha:", r);
                            return true;
                        }

                        const fechaRedencion = new Date(fechaRaw);
                        const esVigente = fechaRedencion >= inicioSemestre;

                        console.log("DIAGNÓSTICO REDENCIÓN:", {
                            puntosUsados: r.puntos_usados,
                            fechaRedencion: fechaRedencion.toLocaleDateString(),
                            puntosValidosDesde: inicioSemestre.toLocaleDateString(),
                            proximoReinicioACero: proximoReinicio.toLocaleDateString(),
                            cuentaParaEsteSemestre: esVigente
                        });

                        return esVigente;
                    })
                    .reduce((acum: number, r: any) => acum + Number(r.puntos_usados || 0), 0);

                setTotalDescontados(descontados);
            }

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
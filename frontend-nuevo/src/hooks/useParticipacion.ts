import { API_URL } from "../constans/api";
import { useState, useEffect } from "react";
import { type Participacion } from "../interfaces/Participacion";
import { type CriterioPuntuacion } from "../interfaces/CriterioPuntuacion";

export interface RespuestaAPI {
    success: boolean;
    mensaje: string;
}

export function useParticipaciones() {

    const [participaciones, setParticipaciones] = useState<Participacion[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [criterios, setCriterios] = useState<CriterioPuntuacion[]>([]);   

    // =========================
    // GET
    // =========================
    async function fetchParticipaciones() {
        setLoading(true);

        try {
            const response = await fetch(`${API_URL}/participaciones`);

            if (!response.ok) {
                console.log("Error en la petición");
                return;
            }

            const data = await response.json();
            setParticipaciones(data);

        } catch (error) {
            console.error("Error al cargar participaciones:", error);

        } finally {
            setLoading(false);
        }
    }

    async function fetchCriterios() {
        console.log("EJECUTANDO fetchCriterios"); 
        try {
            const response = await fetch(`${API_URL}/criterios`);

            if (!response.ok) return;

            const data = await response.json();
            console.log("CRITERIOS RECIBIDOS:", data);
            setCriterios(data);
        } catch (error) {
            console.error("Error al cargar criterios:", error);
        }
    }

    // =========================
    // CREAR
    // =========================
    async function crearParticipacion(datos: Participacion) {

        try {
            const response = await fetch(
                `${API_URL}/participaciones`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(datos)
                }
            );

            if (response.ok) {

                const resultado = await response.json();
                
                const historialResponse = await fetch(`${API_URL}/historial`, {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        id_estudiante: datos.id_estudiante,
                        id_criterio: datos.id_criterio,
                        id_participacion: resultado.idParticipacion,
                        puntos_obtenidos: resultado.puntosAsignados,
                        descripcion_accion: "Participación registrada"
                    })
                    
                });
                console.log(
                    "RESPUESTA HISTORIAL:",
                    historialResponse.status
                );

                if (!historialResponse.ok) {
                    const errorHistorial = await historialResponse.text();
                    console.error(
                        "ERROR AL GUARDAR HISTORIAL:",
                        errorHistorial
                    );
                }
                await fetchParticipaciones();
                return { success: true };
            }

            return {
                success: false,
                error: "Posible duplicado o error de red"
            };

        } catch (error) {
            console.error("Error al crear:", error);

            return {
                success: false,
                error
            };
        }
    }

    // =========================
    // ACTUALIZAR 
    // =========================
    async function actualizarParticipacion(
        id: number,
        participacion: Participacion,
        motivo_cambio: string,
        usar_snapshot: boolean
    ): Promise<RespuestaAPI> {

        try {

            const response = await fetch(
                `${API_URL}/participaciones/${id}`,
                {
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({...participacion, motivo_cambio, usar_snapshot})
                }
            );

            const data = await response.json();

            if (response.ok) {

                await fetchParticipaciones();

                return {
                    success: true,
                    mensaje: data.mensaje
                };
            }
            console.log("ERROR DEL PUT:", data);
            return {
                success: false,
                mensaje: data.mensaje
            };

        } catch {

            return {
                success: false,
                mensaje: "Error de conexión con el servidor"
            };

        }

    }

    // =========================
    // ELIMINAR
    // =========================
    async function eliminarParticipacion(id: number, motivo: string): Promise<RespuestaAPI> {
        try {
            const response = await fetch(
                `${API_URL}/participaciones/${id}`,
                {
                    method: "DELETE",
                    headers: {
                        "Content-Type" : "application/json"
                    },
                    body: JSON.stringify({
                        motivo_cambio: motivo
                    })
                }
            );

            const data = await response.json();

            if (response.ok) {

                await fetchParticipaciones();

                return {
                    success: true,
                    mensaje: data.mensaje
                };
            }

            return {
                success: false,
                mensaje: data.mensaje
            };

        } catch {

            return {
                success: false,
                mensaje: "Error de conexión con el servidor"
            };

        }

    }

    // =========================
    // INIT
    // =========================
    useEffect(() => {
        fetchParticipaciones();
        fetchCriterios();
    }, []);

    
    return {
        participaciones,
        criterios,
        loading,
        crearParticipacion,
        actualizarParticipacion,
        eliminarParticipacion,
        refetch: fetchParticipaciones
    };
}
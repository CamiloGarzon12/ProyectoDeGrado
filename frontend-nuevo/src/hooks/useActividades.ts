import { API_URL } from "../constans/api";
import { useState, useEffect } from 'react';
import { type Actividad } from '../interfaces/Actividad';
import { type EstudianteActividad } from '../interfaces/EstudianteActividad';

interface RespuestaAPI {
    success: boolean;
    mensaje: string;
}

export function useActividades() {

    const [actividades, setActividades] = useState<Actividad[]>([]);
    const [loading, setLoading] = useState<boolean>(true);

    // GET
    async function fetchActividades() {
        setLoading(true);
        try {
            const response = await fetch(`${API_URL}/actividades`);
            if (!response.ok) {
                console.log('Error en la peticion');
                return;
            }
            const data = await response.json();
            setActividades(data);

        } catch (error) {
            console.error("Error al cargar actividades:", error);

        } finally {
            setLoading(false);
        }
    }

    // CREAR
   async function crearActividad(datos: Actividad): Promise<RespuestaAPI> {

        try {
            const response = await fetch(`${API_URL}/actividades`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(datos)
            });

        const data = await response.json();

            if(response.ok){

                await fetchActividades();

                return {
                    success:true,
                    mensaje:data.mensaje || "Actividad creada correctamente"
                };
            }

            return {
                success:false,
                mensaje:data.mensaje || "Error al crear la actividad"
            };


        } catch(error){

            console.error("Error al crear:", error);

            return {
                success:false,
                mensaje:"Error de conexión con el servidor"
            };
        }
    }
    
    // MODIFICAR
    async function actualizarActividad(id: number, datos: Actividad, motivo_cambio?: string): Promise<RespuestaAPI> {
        try {
            const response = await fetch(`${API_URL}/actividades/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },//tipo de dato
                body: JSON.stringify({...datos, motivo_cambio})//convierte a json
            });

            const data = await response.json();

            if(response.ok){
                await fetchActividades();
                return {
                    success: true,
                    mensaje: data.mensaje || "Actividad actualizada correctamente"
                };
            }

            return {
                success: false,
                mensaje: data.mensaje || "Error al actualizar actividad"
            };

        } catch (error) {
            console.error("Error al actualizar:", error);

            return {
                success: false,
                mensaje: "Error de conexión con el servidor"
            };
        }
    }

    // ELIMINAR
    async function eliminarActividad(id: number, motivo_cambio: string): Promise<RespuestaAPI> {
        try {
            const response = await fetch(`${API_URL}/actividades/${id}`, {
                method: 'DELETE',
                headers:{ 
                    'Content-Type' : 'application/json'
                },
                body: JSON.stringify({
                    motivo_cambio
                })
            });

            const data = await response.json();

            if(response.ok){
                await fetchActividades();
                return {
                    success: true,
                    mensaje: data.mensaje || "Actividad eliminada correctamente"
                };
            }

            return {
                success: false,
                mensaje: data.mensaje || "Error al eliminar actividad"
            };

        } catch (error) {
            console.error("Error al eliminar:", error);

            return {
                success: false,
                mensaje: "Error de conexión con el servidor"
            };
        }
    }

    // INSCRITOS EN UNA ACTIVIDAD
    async function obtenerEstudiantesActividad(id: number): Promise<EstudianteActividad[]> {
        try {
            const response = await fetch(`${API_URL}/actividades/${id}/estudiantes`);

            if (!response.ok) {
                console.error("Error al obtener los inscritos");
                return [];
            }

            const data = await response.json();
            return data;

        } catch (error) {
            console.error("Error al cargar los inscritos:", error);
            return [];
        }
    }

    useEffect(() => {
        fetchActividades();
    }, []);
        console.log("Hook cargado");

    return {
        actividades,
        loading,
        crearActividad,
        actualizarActividad,
        eliminarActividad,
        obtenerEstudiantesActividad,
        refetch: fetchActividades
    };
}
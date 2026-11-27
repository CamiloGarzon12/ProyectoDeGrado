import { API_URL } from "../constans/api";
import { useState, useEffect } from 'react';
import { type CriterioPuntuacion } from '../interfaces/CriterioPuntuacion';

export function useCriteriosPuntuacion() {

    const [criterios, setCriterios] = useState<CriterioPuntuacion[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    // GET
    async function fetchCriterios() {
        setLoading(true);
        try {
            const response = await fetch(`${API_URL}/criterios`);
             if (!response.ok) {
                console.log('Error en la peticion');
                return;
            }
            const data = await response.json();
            setCriterios(data);
            setError(null);

        } catch (error) {
            console.error('Error al cargar criterios:', error);
            setError('No se pudo conectar con el servidor');
        } finally {
            setLoading(false);
        }
    }

    // CREAR
    async function crearCriterio(datos: CriterioPuntuacion) {
        try {
            const { id_criterio, ...body } = datos;
            const response = await fetch(
                `${API_URL}/criterios`,
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(body)
                }
            );
            if (response.ok) {
                await fetchCriterios();
                return {
                    success: true
                };
            }
            return {
                success: false,
                error: 'No fue posible crear el criterio'
            };

        } catch (error) {
            console.error('Error al crear:', error);
            return {
                success: false,
                error
            };
        }
    }

    // MODIFICAR
    async function actualizarCriterio(id: number, datos: CriterioPuntuacion, motivo_cambio: string) {
        try {
            const response = await fetch(
                `${API_URL}/criterios/${id}`,
                {
                    method: 'PUT',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({...datos, motivo_cambio})
                }
            );

            const data = await response.json();
            if (response.ok) {

                await fetchCriterios();

                return {
                    success: true,
                    requiereMotivo: false,
                    mensaje: data.mensaje
                };
            }

            return {
                success: false,
                requiereMotivo: data.requiereMotivo || false,
                mensaje: data.mensaje
            };

        } catch (error) {
            console.error("Error al actualizar:", error);

            return {
                success: false,
                requiereMotivo: false,
                mensaje: "No fue posible actualizar el criterio"
            };
        }
    }

    // ELIMINAR
    async function eliminarCriterio(id: number, motivo_cambio: string) {

    try {

        const response = await fetch(
            `${API_URL}/criterios/${id}`,
            {
                method: 'DELETE',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    motivo_cambio
                })
            
            }
        );


        const data = await response.json();


        if (response.ok) {

            setCriterios(prev =>
                prev.filter(
                    c => c.id_criterio !== id
                )
            );


            return {
                success: true,
                requiereMotivo: false,
                mensaje: data.mensaje
            };

        }
        return {
            success: false,
            requiereMotivo: data.requiereMotivo || false,
            mensaje: data.mensaje
        };

    } catch (error) {

        console.error(
            'Error al eliminar criterio:',
            error
        );


        return {
            success: false,
            requiereMotivo: false,
            mensaje: "No fue posible eliminar el criterio"
        };

    }
}
    
    useEffect(() => {
        fetchCriterios();
    }, []);

    return {
        criterios,
        loading,
        error,
        crearCriterio,
        actualizarCriterio,
        eliminarCriterio,
        refetch: fetchCriterios
    };
}
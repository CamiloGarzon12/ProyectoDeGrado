import { API_URL } from "../constans/api";
import { useState, useEffect } from 'react';
import { type Area } from '../interfaces/Area';

export function useAreas() {

    const [areas, setAreas] = useState<Area[]>([]); // Estado para la lista
    const [loading, setLoading] = useState<boolean>(true); // Estado de carga

    async function fetchAreas() {
        try {
            const response = await fetch(`${API_URL}/areas`);
            if (!response.ok) {
                console.log('Error en la petición');
                return;
            }
            const data = await response.json();
            setAreas(data);
        } catch (error) {
            console.error("Error al cargar áreas:", error);
        } finally {
            setLoading(false);
        }
    }
    useEffect(() => {
        fetchAreas();
    }, []);

    return {
        areas,
        loading,
        refetch: fetchAreas // refresca de manera inmediata por cada area nueva
    };
}
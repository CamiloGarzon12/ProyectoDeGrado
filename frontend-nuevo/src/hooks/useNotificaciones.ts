import { API_URL } from "../constans/api";
import { useEffect, useState } from "react";
import { type Notificacion, type CambioNotificacion } from "../interfaces/Notificacion";

export function useNotificaciones(open: boolean) {

    const [notificaciones, setNotificaciones] = useState<Notificacion[]>([]);
    const [cambios, setCambios] = useState<CambioNotificacion[]>([]);

    const [loading, setLoading] = useState(true);

    const cargarNotificaciones = async () => {

        setLoading(true);

        try {

            const response = await fetch(
                `${API_URL}/historial/notificaciones`
            );

            if (response.ok) {

                const data = await response.json();
                setNotificaciones(data.historial);
                setCambios(data.cambios);
            }

        } catch (error) {

            console.error(
                "Error cargando notificaciones:",
                error
            );

        } finally {

            setLoading(false);
        }
    };

    useEffect(() => {
        if (open) {
            cargarNotificaciones();
        }
    }, [open]);

    return {
        notificaciones,
        cambios,
        loading,
        refetch: cargarNotificaciones
    };
}

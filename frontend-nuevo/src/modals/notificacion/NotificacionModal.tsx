import { useState } from "react";

import { useNotificaciones } from "../../hooks/useNotificaciones";

import { generarReporteExcel } from "../../utils/notificacion/notificacionExcel";
import { alertaErrorExportarNotificaciones } from "../../alerts/notificacion/notificacionAlerts";

import { NotificacionHeader } from "../../sections/notificacion/NotificacionHeader";
import { NotificacionHistorial } from "../../sections/notificacion/NotificacionHistorial";
import { NotificacionCambios } from "../../sections/notificacion/NotificacionCambios";

import "../../assets/css/notificaciones.css";

interface Props {
    open: boolean;
    onClose: () => void;
}

export const NotificacionModal = ({ open, onClose }: Props) => {

    const { notificaciones, cambios, loading } = useNotificaciones(open);
    const [exportando, setExportando] = useState(false);

    const exportarExcel = async() => {

        if (notificaciones.length === 0 && cambios.length === 0) {
            return;
        }

        setExportando(true);

        try {

            await generarReporteExcel();

        } catch (error) {

            console.error("Error al exportar notificaciones:", error);

            alertaErrorExportarNotificaciones();

        } finally {

            setExportando(false);
        }
    };

    if (!open) return null;

    const hayDatos = notificaciones.length > 0 || cambios.length > 0;

    return (

        <div className="notification-overlay"
            onClick={onClose}
        >

            <div className="notification-modal"
                onClick={(e) => e.stopPropagation()}
            >

                <NotificacionHeader
                    exportando={exportando}
                    puedeExportar={hayDatos}
                    onExport={exportarExcel}
                    onClose={onClose}
                />

                <div className="notification-body">

                    {loading ? (
                        <p>Cargando...</p>

                    ) : !hayDatos ? (
                        <p>No hay notificaciones.</p>

                    ) : (
                        <>
                            <NotificacionHistorial
                                notificaciones={notificaciones}
                            />

                            <NotificacionCambios
                                cambios={cambios}
                            />
                        </>
                    )}

                </div>

            </div>

        </div>
    );
};

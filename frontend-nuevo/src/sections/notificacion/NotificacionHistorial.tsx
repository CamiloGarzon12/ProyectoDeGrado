import { NotificacionRow } from "../../components/NotificacionRow";
import { type Notificacion } from "../../interfaces/Notificacion";

interface Props {
    notificaciones: Notificacion[];
}

export const NotificacionHistorial = ({
    notificaciones
}: Props) => {

    if (notificaciones.length === 0) return null;

    return (
        <>
            <h3 className="notificacion-section-title">
                Historial de puntos
            </h3>

            {notificaciones.map((notificacion) => (
                <NotificacionRow
                    key={notificacion.id_historial}
                    notificacion={notificacion}
                />
            ))}
        </>
    );
};

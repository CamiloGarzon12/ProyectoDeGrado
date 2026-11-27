import { CambioNotificacionRow } from "../../components/CambioNotificacionRow";
import { type CambioNotificacion } from "../../interfaces/Notificacion";

interface Props {
    cambios: CambioNotificacion[];
}

export const NotificacionCambios = ({
    cambios
}: Props) => {

    if (cambios.length === 0) return null;

    return (
        <>
            <h3 className="notification-section-title">
                Cambios del sistema
            </h3>

            {cambios.map((cambio) => (
                <CambioNotificacionRow
                    key={`cambio-${cambio.id_cambio}`}
                    cambio={cambio}
                />
            ))}
        </>
    );
};

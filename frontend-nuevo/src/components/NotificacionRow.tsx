import { type Notificacion } from "../interfaces/Notificacion";
import { formatearFecha } from "../utils/notificacion/notificacionHelpers";

interface Props {
    notificacion: Notificacion;
}

export const NotificacionRow = ({
    notificacion
}: Props) => {

    const esRedencion = notificacion.tipo_accion === "REDENCION";
    const esAsignacion = notificacion.tipo_accion === "ASIGNACION";

    return (

        <div className={`notification-card ${
            esRedencion ? "card-red" : "card-green"
        }`}
        >

            <div className="notification-icon">

                {
                    esAsignacion ? (
                        <i className="fa-solid fa-award"></i>
                    ) : esRedencion ? (
                        <i className="fa-solid fa-gift"></i>
                    ) : (
                        <i className="fa-solid fa-bell"></i>
                    )
                }

            </div>

            <div className="notification-content">

                <div className="notification-top">

                    <strong>
                        {notificacion.nombre_estudiante}
                    </strong>

                    <span>
                        {formatearFecha(notificacion.fecha_historial)}
                    </span>

                </div>

                {esAsignacion && (
                    <div className="notification-info">
                        <span>
                            <i className="fa-solid fa-calendar-check"></i>
                            <strong>Actividad:</strong>{" "}
                            {notificacion.nombre_actividad || "No disponible"}
                        </span>
                    </div>
                )}

                <p>
                    {notificacion.descripcion_accion}
                </p>

                <div
                    className={`notification-points ${
                        esRedencion ? "negative" : "positive"
                    }`}
                >
                    {esAsignacion ? "+" : "-"}
                    {notificacion.puntos_obtenidos} pts
                </div>

            </div>
        </div>
    );
};

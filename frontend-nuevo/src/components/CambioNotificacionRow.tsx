import { type CambioNotificacion } from "../interfaces/Notificacion";

import {
    formatearFecha,
    obtenerNombreActividad,
    obtenerNombreCriterio,
    obtenerNombreProducto
} from "../utils/notificacion/notificacionHelpers";

interface Props {
    cambio: CambioNotificacion;
}

export const CambioNotificacionRow = ({
    cambio
}: Props) => {

    const esActividad =
        cambio.tipo_cambio === "EDICION ACTIVIDAD" ||
        cambio.tipo_cambio === "ELIMINACION ACTIVIDAD";

    const esCriterio =
        cambio.tipo_cambio === "EDICION CRITERIO" ||
        cambio.tipo_cambio === "ELIMINACION CRITERIO";

    const esProducto =
        cambio.tipo_cambio === "EDICION PRODUCTO" ||
        cambio.tipo_cambio === "ELIMINACION PRODUCTO";

    const esParticipacion =
        cambio.tipo_cambio === "EDICION PARTICIPACION" ||
        cambio.tipo_cambio === "ELIMINACION PARTICIPACION";

    const esEliminacion = cambio.tipo_cambio.includes("ELIMINACION");

    let titulo = "Cambio realizado";

    if (esActividad) {
        titulo = esEliminacion
            ? "Actividad eliminada"
            : "Actividad modificada";

    } else if (esCriterio) {
        titulo = esEliminacion
            ? "Criterio eliminado"
            : "Criterio modificado";

    } else if (esProducto) {
        titulo = esEliminacion
            ? "Producto eliminado"
            : "Producto modificado";

    } else if (esParticipacion) {
        titulo = esEliminacion
            ? "Participación eliminada"
            : "Participación modificada";
    }

    return (

        <div className={`notification-card ${
            esEliminacion ? "card-red" : "card-change"
        }`}
        >

            <div className="notification-icon">
                {esEliminacion ? (
                    <i className="fa-solid fa-trash"></i>

                ) : esCriterio ? (
                    <i className="fa-solid fa-list-check"></i>

                ) : esProducto ? (
                    <i className="fa-solid fa-gift"></i>

                ) : esActividad ? (
                    <i className="fa-solid fa-calendar-check"></i>

                ) : (
                    <i className="fa-solid fa-user"></i>
                )}

            </div>

            <div className="notification-content">

                <div className="notification-top">
                    <strong>
                        {titulo}
                    </strong>
                    <span>
                        {formatearFecha(cambio.fecha_cambio)}
                    </span>
                </div>

                {esParticipacion && (
                    <div className="notification-info">
                        <span>
                            <i className="fa-solid fa-user"></i>
                            <strong> Estudiante: </strong>{" "}
                            {cambio.nombre_estudiante || "No disponible"}
                        </span>

                        <span>
                            <i className="fa-solid fa-calendar-check"></i>
                            <strong> Actividad: </strong>{" "}
                            {cambio.nombre_actividad || "No disponible"}
                        </span>
                    </div>
                )}

                {esActividad && (
                    <div className="notification-info">
                        <span>
                            <i className="fa-solid fa-calendar-check"></i>
                            <strong> Actividad: </strong>{" "}
                            {obtenerNombreActividad(cambio)}
                        </span>
                    </div>
                )}

                {esCriterio && (
                    <div className="notification-info">
                        <span>
                            <i className="fa-solid fa-list-check"></i>
                            <strong> Criterio: </strong>{" "}
                            {obtenerNombreCriterio(cambio)}
                        </span>
                    </div>
                )}

                {esProducto && (
                    <div className="notification-info">
                        <span>
                            <i className="fa-solid fa-gift"></i>
                            <strong> Producto: </strong>{" "}
                            {obtenerNombreProducto(cambio)}
                        </span>
                    </div>
                )}

                <div className="notification-description">
                    <strong>
                        <i className="fa-solid fa-file-lines"></i>
                        Descripción del cambio
                    </strong>
                    <span>
                        {cambio.descripcion_cambio}
                    </span>
                </div>

                <div className="notification-reason">
                    <strong>
                        <i className="fa-solid fa-comment"></i>{" "}Motivo:
                    </strong>{" "}
                    <span>
                        {cambio.motivo_cambio}
                    </span>
                </div>

            </div>
        </div>
    );
};

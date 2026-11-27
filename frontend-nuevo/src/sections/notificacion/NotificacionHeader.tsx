interface Props {
    exportando: boolean;
    puedeExportar: boolean;
    onExport: () => void;
    onClose: () => void;
}

export const NotificacionHeader = ({
    exportando,
    puedeExportar,
    onExport,
    onClose
}: Props) => {

    return (

        <div className="notification-header">

            <div>
                <h2>Avisos y Notificaciones</h2>
                <p>Historial reciente del sistema</p>
            </div>

            <div className="notification-actions">

                <button className="export-notification"
                    onClick={onExport}
                    disabled={exportando || !puedeExportar}
                >
                    <i className="fa-solid fa-file-excel"></i>
                    {exportando ? "Exportando..." : "Exportar"}
                </button>

                <button className="close-notification"
                    onClick={onClose}
                >
                    <i className="fa-solid fa-xmark"></i>
                </button>

            </div>
        </div>
    );
};

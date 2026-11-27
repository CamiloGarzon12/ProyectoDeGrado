interface Props {
    onNuevaActividad: () => void;
}

export const ActividadHeader = ({
    onNuevaActividad
}: Props) => {

    return (

        <header className="view-header">

            <div className="titles">

                <h2 className="main-title">
                    Actividades
                </h2>

                <p className="sub-title">
                    Gestione actividades de bienestar institucional
                </p>

            </div>

            <button
                className="btn-primary"
                onClick={onNuevaActividad}
            >
                <i className="fa-solid fa-circle-plus"></i>
                Nueva Actividad
            </button>

        </header>
    );
};
interface Props {

    onNuevaRedencion: () => void;
}

export const RedencionHeader = ({
    onNuevaRedencion
}: Props) => {

    return (

        <header className="view-header">

            <div className="titles">

                <h2 className="main-title">

                    Gestione Redenciones

                </h2>

                <p className="sub-title">

                    Administre las redenciones de los estudiantes.

                </p>

            </div>

            <button
                className="btn-primary"
                onClick={onNuevaRedencion}
            >

                <i className="fa-solid fa-plus"></i>

                Nueva Redención

            </button>

        </header>
    );
};
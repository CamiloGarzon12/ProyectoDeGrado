import "../assets/css/limpiarFiltros.css";

interface Props {
    onLimpiar: () => void;
    disabled?: boolean;
    flotante?: boolean;
}

export const LimpiarFiltrosButton = ({
    onLimpiar,
    disabled = false,
    flotante = false
}: Props) => {

    const boton = (

        <button
            type="button"
            className="btn-limpiar-filtros"
            onClick={onLimpiar}
            disabled={disabled}
            aria-label="Quitar filtros"
            data-tooltip="Quitar filtros"
        >
            <i className="fa-solid fa-filter-circle-xmark"></i>
        </button>

    );

    if (flotante) {
        return <div className="acciones-flotantes">{boton}</div>;
    }

    return boton;
};

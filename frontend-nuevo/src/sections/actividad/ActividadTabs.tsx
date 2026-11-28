export type TabActividades = "activas" | "inactivas";

interface Props {
    tab: TabActividades;
    onChange: (tab: TabActividades) => void;
    totalActivas: number;
    totalInactivas: number;
}

export const ActividadTabs = ({
    tab,
    onChange,
    totalActivas,
    totalInactivas
}: Props) => {

    return (

        <div
            className="actividad-tabs"
            role="tablist"
            aria-label="Filtrar actividades por estado"
        >

            <button
                type="button"
                role="tab"
                aria-selected={tab === "activas"}
                className={
                    tab === "activas"
                        ? "actividad-tab active"
                        : "actividad-tab"
                }
                onClick={() => onChange("activas")}
            >
                <i className="fa-solid fa-circle-check"></i>
                Activas
                <span className="actividad-tab-count">
                    {totalActivas}
                </span>
            </button>

            <button
                type="button"
                role="tab"
                aria-selected={tab === "inactivas"}
                className={
                    tab === "inactivas"
                        ? "actividad-tab active"
                        : "actividad-tab"
                }
                onClick={() => onChange("inactivas")}
            >
                <i className="fa-solid fa-clock-rotate-left"></i>
                Inactivas
                <span className="actividad-tab-count">
                    {totalInactivas}
                </span>
            </button>

        </div>

    );
};

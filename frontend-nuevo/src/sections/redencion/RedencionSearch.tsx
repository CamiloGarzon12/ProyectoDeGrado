import { LimpiarFiltrosButton } from "../../components/LimpiarFiltrosButton";

interface Props {

    filtroEstudiante: string;
    setFiltroEstudiante: (value: string) => void;

    fechaInicio: string;
    setFechaInicio: (value: string) => void;

    fechaFin: string;
    setFechaFin: (value: string) => void;
}

export const RedencionSearch = ({
    filtroEstudiante,
    setFiltroEstudiante,
    fechaInicio,
    setFechaInicio,
    fechaFin,
    setFechaFin
}: Props) => {

    const hayFiltros = !!(filtroEstudiante || fechaInicio || fechaFin);

    const limpiarFiltros = () => {
        setFiltroEstudiante("");
        setFechaInicio("");
        setFechaFin("");
    };

    return (

        <section className="search-bar-container">

            <div className="search-wrapper">

                <div className="search-field">

                    <label>Buscar</label>

                    <div className="input-with-icon">

                        <i className="fa-solid fa-magnifying-glass search-icon"></i>

                        <input
                            type="text"
                            className="rd-search-input"
                            placeholder="Buscar por nombre o código..."
                            value={filtroEstudiante}
                            onChange={(e) =>
                                setFiltroEstudiante(e.target.value)
                            }
                        />

                    </div>

                </div>

                <div className="date-field">

                    <label>Desde</label>

                    <input
                        type="date"
                        value={fechaInicio}
                        onChange={(e) => {
                            const nuevaFecha = e.target.value;
                            setFechaInicio(nuevaFecha);

                            if(fechaInicio && fechaFin < nuevaFecha){
                                setFechaFin("");
                            }
                        }}
                    />

                </div>

                <div className="date-field">

                    <label>Hasta</label>

                    <input
                        type="date"
                        value={fechaFin}
                        min={fechaInicio}
                        onChange={(e) =>
                            setFechaFin(e.target.value)
                        }
                    />

                </div>

            </div>

            <LimpiarFiltrosButton
                onLimpiar={limpiarFiltros}
                disabled={!hayFiltros}
                flotante
            />

        </section>

);
};
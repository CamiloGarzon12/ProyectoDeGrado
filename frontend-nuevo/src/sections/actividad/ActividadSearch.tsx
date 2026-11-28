import { LimpiarFiltrosButton } from "../../components/LimpiarFiltrosButton";

interface Props {
    busqueda: string;
    setBusqueda: (value: string) => void;
    fecha: string;
    setFecha: (value: string) => void;
    fechaFin: string;
    setFechaFin: (value: string) => void;
}

export const ActividadSearch = ({
    busqueda,
    setBusqueda,
    fecha,
    setFecha,
    fechaFin,
    setFechaFin
}: Props) => {

    const hayFiltros = !!(busqueda || fecha || fechaFin);

    const limpiarFiltros = () => {
        setBusqueda("");
        setFecha("");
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
                            placeholder="Buscar por nombre o área..."
                            value={busqueda}
                            onChange={(e) => setBusqueda(e.target.value)}
                        />

                    </div>
                </div>
                <div className="date-field">

                    <label>Desde</label>

                    <input
                        type="date"
                        value={fecha}
                        onChange={(e) => {
                            const nuevaFecha = e.target.value;
                            setFecha(nuevaFecha);

                            if (fecha && fechaFin < nuevaFecha){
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
                        min={fecha}
                        onChange={(e) => setFechaFin(e.target.value)}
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
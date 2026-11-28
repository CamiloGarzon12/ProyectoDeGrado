import { ParticipacionRow } from "../../components/ParticipacionRow";
import { LimpiarFiltrosButton } from "../../components/LimpiarFiltrosButton";
import { type Participacion } from "../../interfaces/Participacion";
import { type Estudiante } from "../../interfaces/Estudiante";

interface Props {
    participaciones: Participacion[];
    estudianteEncontrado: Estudiante | null;

    fechaInicio: string;
    setFechaInicio: (value: string) => void;

    fechaFin: string;
    setFechaFin: (value: string) => void;

    onEdit: (p: Participacion) => void;
    onDelete: (id: number) => void;
}

export const ParticipacionTable = ({
    participaciones,
    estudianteEncontrado,
    fechaInicio,
    setFechaInicio,
    fechaFin,
    setFechaFin,
    onEdit,
    onDelete
}: Props) => {

    const hayFiltros = !!(fechaInicio || fechaFin);

    const limpiarFiltros = () => {
        setFechaInicio("");
        setFechaFin("");
    };

    return (

        <section className="card table-card">

            <header className="card-header bg-white">
                <i className="fa-solid fa-users icon-blue"></i>
                <h3>Registro de Participaciones</h3>
            </header>

            <section className="search-bar-container">
                <div className="search-wrapper">
                    <div className="date-field">

                        <label>Desde</label>
                        <input
                            type="date"
                            value={fechaInicio}
                            onChange={(e) => {
                                const nuevaFecha = e.target.value;
                                setFechaInicio(nuevaFecha);

                                // Si "Hasta" queda antes de "Desde", se limpia
                                if (fechaFin && fechaFin < nuevaFecha) {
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
                            onChange={(e) => setFechaFin(e.target.value)}
                        />

                    </div>

                </div>
            </section>

            <LimpiarFiltrosButton
                onLimpiar={limpiarFiltros}
                disabled={!hayFiltros}
                flotante
            />
            
            <div className="table-responsive">

                <table className="data-table participacion-table">

                    <thead>
                        <tr>
                            <th>Estudiante</th>
                            <th>Actividad</th>
                            <th>Tipo</th>
                            <th>Fecha</th>
                            <th>Acciones</th>
                        </tr>
                    </thead>

                    <tbody>

                        {!estudianteEncontrado ? (

                            <tr>
                                <td
                                    colSpan={5}
                                    style={{
                                        textAlign: "center",
                                        padding: "20px"
                                    }}
                                >
                                    Busque un estudiante para visualizar o registrar participaciones.
                                </td>
                            </tr>

                        ) : participaciones.length === 0 ? (

                            <tr>
                                <td
                                    colSpan={5}
                                    style={{
                                        textAlign: "center",
                                        padding: "20px"
                                    }}
                                >
                                    El estudiante aún no tiene participaciones registradas.
                                </td>
                            </tr>

                        ) : (

                            participaciones.map((p: Participacion) => (

                                <ParticipacionRow
                                    key={p.id_participacion}
                                    participacion={p}
                                    onEdit={onEdit}
                                    onDelete={onDelete}
                                />

                            ))

                        )}

                    </tbody>

                </table>

            </div>

        </section>
    );
};
import type { Actividad } from '../interfaces/Actividad';

interface Props {
    actividad: Actividad;
    onEdit: (act: Actividad) => void;
    onDelete: (id: number) => void;
    onVerEstudiantes: (act: Actividad) => void;
}

export const ActividadRow = ({
    actividad,
    onEdit,
    onDelete,
    onVerEstudiantes
}: Props) => {

    const fecha = actividad.fecha_actividad?.split('T')[0];

    // Fecha de la actividad (sin hora)
    const fechaActividad = actividad.fecha_actividad.split("T")[0];
    const hoy = new Date();
    const anio = hoy.getFullYear();
    const mes = String(hoy.getMonth() + 1).padStart(2, "0");
    const dia = String(hoy.getDate()).padStart(2, "0");

    const fechaHoy = `${anio}-${mes}-${dia}`;

    // Solo se puede editar si la actividad es hoy o futura
    const puedeEditar = !!fechaActividad && fechaActividad >= fechaHoy;

    return (
        <tr>
            <td>
                <div className="actividad-card-info">

                    <div className="actividad-card-title">
                        {actividad.nombre_actividad}
                    </div>

                    <div
                        className="actividad-card-description"
                        title={actividad.descripcion_actividad}
                    >
                        {actividad.descripcion_actividad}
                    </div>

                </div>
            </td>

            <td>
                <div className="actividad-cell-center">
                    {fecha}
                </div>
            </td>

            <td>
                <div className="actividad-cell-center">
                    {actividad.nombre_area || 'N/A'}
                </div>
            </td>

           
            <td>
                <div className="actividad-cell-center">
                    {actividad.localizacion_actividad}
                </div>
            </td>

          
            <td>
                <div className="actividad-cell-center">

                    <span className="actividad-pill-points">
                        {actividad.puntos_actividad} pts
                    </span>

                </div>
            </td>

            <td> 

                <div className="cupos-info">
                    <span className="cupos-numeros">
                        {actividad.inscritos ?? 0} / {actividad.cupos_actividad ?? 0}
                    </span>

                    <span className="cupos-disponibles">
                        {actividad.cupos_disponibles ?? 0} disponibles
                    </span>
                </div>

            </td>

    
            <td>

                <div className="actividad-actions">

                    <button
                        type="button"
                        className="actividad-btn-icon view"
                        onClick={() => onVerEstudiantes(actividad)}
                        title={
                            (actividad.inscritos ?? 0) > 0
                                ? "Ver estudiantes inscritos"
                                : "No hay estudiantes inscritos"
                        }
                        disabled={(actividad.inscritos ?? 0) === 0}
                    >
                        <i className="fa-solid fa-eye"></i>
                    </button>

                    <button
                        className="actividad-btn-icon edit"
                        onClick={() => onEdit(actividad)}
                        title= {
                        puedeEditar
                                ? "Editar actividad"
                                : "No se puede editar una actividad finalizada"
                        }
                        disabled={!puedeEditar}
                    >
                    
                        <i className="fa-solid fa-pen-to-square"></i>
                    </button>

                  
                    <button
                        className="actividad-btn-icon delete"
                        onClick={() => onDelete(actividad.id_actividad)}
                        title="Eliminar actividad"
                    >
                        <i className="fa-solid fa-trash-can"></i>
                    </button>

                </div>

            </td>

        </tr>
    );
};

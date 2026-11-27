import { type Actividad } from "../../interfaces/Actividad";

export const filtrarActividades = (
    actividades: Actividad[],
    busqueda: string,
    fecha: string,
    fechaFin: string
) => {

    return actividades.filter((act) => {

        const coincideBusqueda =
            act.nombre_actividad
                .toLowerCase()
                .includes(busqueda.toLowerCase())

        ||

        act.nombre_area
            ?.toLowerCase()
            .includes(busqueda.toLowerCase())
    
        const fechaActividad = 
            act.fecha_actividad.split("T")[0];
        
        const coincideFecha = 
            (!fecha || fechaActividad >= fecha) &&
            (!fechaFin || fechaActividad <= fechaFin);
        
        return coincideBusqueda && coincideFecha
    });
};
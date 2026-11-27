export const calcularTotalPuntos = (

    actividades: any[],

    criterios: any[],

    actividadSeleccionada: string,

    criterioSeleccionado: string

) => {

    return (

        Number(

            actividades.find(
                a =>
                    a.id_actividad ===
                    Number(actividadSeleccionada)
            )?.puntos_actividad || 0

        )

        +

        Number(

            criterios.find(
                c =>
                    c.id_criterio ===
                    Number(criterioSeleccionado)
            )?.puntos || 0

        )
    );
};


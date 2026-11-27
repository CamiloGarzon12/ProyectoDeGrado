export const filtrarParticipaciones = (data: any[], busqueda: string) => {

    return data.filter(p =>
        String(p.id_estudiante).includes(busqueda) ||
        String(p.id_actividad).includes(busqueda) ||
        p.tipo_participacion?.toLowerCase().includes(busqueda.toLowerCase())
    );
};
import { useState } from "react";
import { usePuntos } from "../hooks/usePuntos";

import {
    alertaEstudianteNoEncontrado,
} from "../alerts/puntos/puntosAlerts";

import {PuntosHeader} from "../sections/puntos/PuntosHeader";
import {PuntosFormulario} from "../sections/puntos/PuntosFormulario";
import {PuntosHistorial} from "../sections/puntos/PuntosHistorial";

import "../assets/css/puntos.css";

const PuntosPage = () => {

  const {
    participaciones,
    estudianteActual,
    totalDescontados,
    buscarEstudiante,
} = usePuntos();

    const [codigo, setCodigo] = useState("");

    const [errors, setErrors] = useState<Record<string, string>>({});
    const [fechaInicio, setFechaInicio] = useState<string>("");
    const [fechaFin, setFechaFin] = useState<string>("");

    // =========================
    // BUSCAR ESTUDIANTE
    // =========================

    const handleBuscar = async (
            e: React.MouseEvent<HTMLButtonElement>
        ) => {

            e.preventDefault();

            setErrors(prev => ({
                ...prev,
                codigo: "",
                estudiante: ""
            }));

            if (!codigo.trim()) {

                setErrors(prev => ({
                    ...prev,
                    codigo: "Ingrese un código"
                }));

                return;
            }

            const estudiante =
                await buscarEstudiante(codigo);

            if (!estudiante) {

                alertaEstudianteNoEncontrado();

                setErrors(prev => ({
                    ...prev,
                    codigo: "Código no válido"
                }));

                return;
            }

            setErrors(prev => ({
                ...prev,
                codigo: "",
                estudiante: ""
            }));
        };


    return (

        <section className="view-container">

            <PuntosHeader />

            <section className="puntos-layout">

                <PuntosFormulario
                    codigo={codigo}
                    setCodigo={setCodigo}
                    estudianteActual={estudianteActual}
                    errors={errors}
                    onBuscar={handleBuscar}
                    setErrors={setErrors}
                />

              <PuntosHistorial
                participaciones={participaciones}
                totalPuntos={Number(estudianteActual?.puntos_acumulados || 0)}
                totalDescontados={totalDescontados}
                fechaInicio={fechaInicio}
                setFechaInicio={setFechaInicio}

                fechaFin={fechaFin}
                setFechaFin={setFechaFin}
            />

            </section>

        </section>
    );
};

export default PuntosPage;
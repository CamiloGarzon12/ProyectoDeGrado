
import { useEffect, useMemo, useState } from "react";

interface Opcion {
    value: string;
    label: string;
}

interface Props {
    opciones: Opcion[];
    value: string;
    onChange: (value: string) => void;
    placeholder: string;
    disabled?: boolean;
    className?: string;
}

export const BuscadorSelect = ({
    opciones,
    value,
    onChange,
    placeholder,
    disabled = false,
    className = ""
}: Props) => {

    const [busqueda, setBusqueda] = useState("");
    const [mostrarOpciones, setMostrarOpciones] = useState(false);

    const opcionSeleccionada = opciones.find(
        (opcion) => opcion.value === value
    );

    // Actualizar el texto cuando cambia la opcion seleccionada
    useEffect(() => {
        if (value) {
            setBusqueda(opcionSeleccionada?.label || "");
        } else {
            setBusqueda("");
        }
    }, [value, opcionSeleccionada?.label]);

    // Filtrar opciones por el inicio del texto
    const opcionesFiltradas = useMemo(() => {
        const texto = busqueda.trim().toLocaleLowerCase();

        if (!texto) {
            return opciones;
        }

        return opciones.filter((opcion) =>
            opcion.label
                .toLocaleLowerCase()
                .startsWith(texto)
        );
    }, [busqueda, opciones]);

    // Seleccionar una opcion
    const seleccionarOpcion = (opcion: Opcion) => {
        onChange(opcion.value);
        setBusqueda(opcion.label);
        setMostrarOpciones(false);
    };

    return (
        <div className="buscador-select">

            <input
                type="text"
                className={`form-control ${className}`}
                placeholder={placeholder}
                value={busqueda}
                disabled={disabled}
                autoComplete="off"

                onFocus={() => {
                    setMostrarOpciones(true);
                }}

                onChange={(e) => {
                    setBusqueda(e.target.value);
                    setMostrarOpciones(true);

                    // Limpiar la seleccion anterior
                    onChange("");
                }}

                onKeyDown={(e) => {
                    if (e.key === "Enter") {
                        e.preventDefault();

                        if (opcionesFiltradas.length > 0) {
                            seleccionarOpcion(opcionesFiltradas[0]);
                        }
                    }

                    if (e.key === "Escape") {
                        setMostrarOpciones(false);
                    }
                }}

                onBlur={() => {
                    setTimeout(() => {
                        setMostrarOpciones(false);
                    }, 150);
                }}
            />

            {mostrarOpciones && !disabled && (
                <div className="buscador-select-opciones">

                    {opcionesFiltradas.length > 0 ? (

                        opcionesFiltradas.map((opcion) => (
                            <button
                                type="button"
                                key={opcion.value}
                                className="buscador-select-opcion"

                                onMouseDown={(e) => {
                                    e.preventDefault();
                                }}

                                onClick={() => {
                                    seleccionarOpcion(opcion);
                                }}
                            >
                                {opcion.label}
                            </button>
                        ))

                    ) : (
                        <div className="buscador-select-vacio">
                            No se encontraron opciones
                        </div>
                    )}

                </div>
            )}

        </div>
    );
};

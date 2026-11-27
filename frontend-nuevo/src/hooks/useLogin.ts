import { API_URL } from "../constans/api";
import { useState } from "react";
import { type Usuario } from "../interfaces/Usuario";

const useLogin = () => {
    const [usuario, setUsuario] = useState<Usuario | null>(null);
    const [cargando, setCargando] = useState(false);
    const [error, setError] = useState("");

    const iniciarSesion = async (
        correo_usuario: string,
        contrasena_usuario: string
    ) => {
        setCargando(true);
        setError("");
        
        try {
            const response = await fetch( `${API_URL}/usuarios/login`, {
                method:"POST",
                headers: {"Content-Type":"application/json"},
                body: JSON.stringify({
                    correo_usuario,
                    contrasena_usuario
                })
            });
            
            const data = await response.json();
            
            if(!response.ok){
                setError(data.mensaje || "No se pudo inciar sesion.");
                return false;
            }
            setUsuario(data.usuario);
            return data.usuario;


        } catch (error) {

            console.error("error al inciar sesion.", error);
            setError("No se pudo conectar con el servidor.");
            return null;

        } finally{

            setCargando(false);
        }
    }
    
    return{
        usuario,
        cargando,
        error,
        iniciarSesion
    };
}

export default useLogin;
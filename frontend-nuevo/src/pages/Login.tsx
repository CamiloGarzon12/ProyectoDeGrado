import {useState} from "react";
import useLogin from "../hooks/useLogin";
import "../assets/css/Login.css";
import type { Usuario } from "../interfaces/Usuario";
import claustroUnimayor from "../assets/images/login.png";

interface LoginProps {
    onLogin: (usuario: Usuario) => void;
}
const Login = ({onLogin} : LoginProps) => {
    
   
    const {cargando, error, iniciarSesion} = useLogin();

    const [correo, setCorreo] = useState("");
    const [contrasena, setContrasena] = useState("");
    const [mostrarContrasena, setMostrarContrasena] = useState(false);

    const handleSummit = async (event: React.FormEvent) => {
        event.preventDefault();

        const usuario = await iniciarSesion(
            correo,
            contrasena
        );
        
        if (usuario) {
            onLogin(usuario);
        }
    };
    
    return (
        <div className="login-container">
            <div className="login-image">
                <img src={claustroUnimayor} alt="Claustro UNIMAYOR" />

            </div>
            <div className="login-card" >
                <h1>UNIMAYOR</h1>
                <h2>Conecta y Crece</h2>
                <h3>Inicio de sesión</h3>

                <form onSubmit={handleSummit}>
                    <div className="login-input-group">

                        <label>Correo electronico</label>
                        <input 
                            type="email" 
                            value={correo}
                            onChange={(event) => setCorreo(event.target.value)}
                            placeholder="Ingrese su correo"
                            required

                        />

                    </div>

                    <div className="login-input-group">

                        <label>Contraseña</label>
                        <div className="password-input-container">
                            <input 
                                type={mostrarContrasena ? "text" : "password"} 
                                value={contrasena}
                                onChange={(event) => setContrasena(event.target.value)}
                                placeholder="Ingrese su contraseña"
                            />
                            <button
                                type="button"
                                className="password-toggle"
                                onClick={() => setMostrarContrasena(!mostrarContrasena)}
                                aria-label={
                                    mostrarContrasena
                                        ? "Ocultar contraseña"
                                        : "Mostrar contraseña"
                                }
                            >
                                <i
                                    className={
                                        mostrarContrasena
                                            ? "fa-solid fa-eye-slash"
                                            : "fa-solid fa-eye"
                                    }
                                ></i>
                            </button>
                        </div>
                    </div>

                    {error && (
                        <p className="login-error">{error}</p>
                    )}

                    <button 
                        type="submit" 
                        disabled={cargando}
                    >
                        {cargando
                            ? "Ingresand..."
                            : "Iniciar Sesion"
                        }
                    </button>
                </form>
               
            </div>
             <div className="login-description">
                    <p>Participa, conecta y crece con Unimayor.</p>
                    <span>Módulo de gestión de participación estudiantil</span>
                </div>
        </div>
    )
   
}
export default Login;
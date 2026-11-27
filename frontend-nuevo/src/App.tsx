import { useState, useEffect } from 'react';

import Login from './pages/Login';
import { type Usuario } from "./interfaces/Usuario";

import Areas from './pages/Areas';
import Actividades from './pages/Actividadades';
import Participaciones from './pages/Participaciones';
import Criterios from './pages/CriteriosPuntuaciones';
import Puntos  from "./pages/Puntos";
import Productos from './pages/Productos';
import Rendenciones from './pages/Rendeciones';
import Reportes from './pages/Reportes';
import Dashboard from './pages/Dashboard';
import { NotificacionModal } from './modals/notificacion/NotificacionModal';
import logoUnimayor from "./assets/images/logo-unimayor.png";
import "./assets/css/main.css";
import "./assets/css/Login.css"


function App() {
    // --- ESTADOS --- 
    const [view, setView] = useState('areas'); 
    const [isCollapsed, setIsCollapsed] = useState(false); 
    const [isMobileActive, setIsMobileActive] = useState(false); 
    const [showProfile, setShowProfile] = useState(false);
    const [showNotifications, setShowNotifications] = useState(false);

    const [usuarioActual, setUsuarioActual] = useState<Usuario | null>(() => {
        const usuarioGuardado = localStorage.getItem("usuario");

        return usuarioGuardado
            ? JSON.parse(usuarioGuardado)
            : null;
    });

     useEffect(() => {
        const handleClickOutside = () => setShowProfile(false);
        window.addEventListener('click', handleClickOutside);
        return () => window.removeEventListener('click', handleClickOutside);
    }, []);

    const renderContent = () => {
        switch (view) {
            case 'areas': return <Areas />;
            case 'dashboard': return <Dashboard/>
            case 'actividades': return <Actividades/>;
            case 'participacion': return <Participaciones/>
            case 'puntos': return <Puntos/>;
            case 'catalogo': return <Productos/>
            case 'redencion': return <Rendenciones/>
            case 'reportes': return <Reportes/>
            case 'criterios': return  <Criterios/>
            default: return <Areas />;
        }
    };
    
    if (!usuarioActual) {
        return ( 
            <Login 
                onLogin={(usuario) => {
                    localStorage.setItem(
                        "usuario",
                        JSON.stringify(usuario)
                    );
                    setUsuarioActual(usuario);
                }}
            />
        );
            
    }

    const obtenerPeriodoActual = () => {
        const fecha = new Date();

        const año = fecha.getFullYear();
        const mes = fecha.getMonth(); // Enero = 0, Julio = 6

        const periodo = mes < 6 ? 1 : 2;

        return `Periodo ${periodo}-${año}`;
    };

    const cerrarSesion = () => {
        localStorage.removeItem("usuario");
        setUsuarioActual(null);
    };


    return (
        <div className="app-container">
            {/* --- SIDEBAR --- */}
            <aside id="sidebar" className={`sidebar ${isCollapsed ? 'collapsed' : ''} ${isMobileActive ? 'active-mobile' : ''}`}>
                <nav className="sidebar-nav">
                    <ul id="menu-list">
                        {[
                            { id: 'dashboard', icon: 'fa-table-cells-large', label: 'Dashboard' },
                            { id: 'areas', icon: 'fa-bullseye', label: 'Áreas Estratégicas' },
                            { id: 'actividades', icon: 'fa-regular fa-calendar-days', label: 'Actividades' },
                            { id: 'participacion', icon: 'fa-users', label: 'Participación Estudiantil' },
                            { id: 'puntos', icon: 'fa-award', label: 'Gestión de Puntos' },
                            { id: 'catalogo', icon: 'fa-bag-shopping', label: 'Catálogo de Beneficios' },
                            { id: 'redencion', icon: 'fa-gift', label: 'Redención de Puntos' },
                            { id: 'reportes', icon: 'fa-file-lines', label: 'Reportes' },
                            { id: 'criterios', icon: 'fa-gear', label: 'Criterios Puntuación' },
                        ].map((item) => (
                            <li 
                                key={item.id}
                                className={`nav-item ${view === item.id ? 'active' : ''}`}
                                onClick={() => {
                                    setView(item.id);
                                }}
                            >
                                <a href="#" title={item.label} onClick={(e) => e.preventDefault()}>
                                    <i className={`fa-solid ${item.icon}`}></i> 
                                    <span>{item.label}</span>
                                </a>
                            </li>
                        ))}
                    </ul>
                </nav>
            </aside>

            {/* --- CONTENIDO PRINCIPAL --- */}
            <div className="main-wrapper">
                <header className="topbar">
                    <div className="topbar-left">
                        {/* BOTÓN HAMBURGUESA */}
                        <button className="menu-toggle-btn"
                             onClick={(e) => {
                                e.stopPropagation();

                                // ESCRITORIO
                                if (window.innerWidth > 768) {
                                    setIsCollapsed(!isCollapsed);
                                }

                                    // MÓVIL
                                else {
                                    setIsMobileActive(!isMobileActive);
                                }
                            }}
                            >
                            <i className="fa-solid fa-bars"></i>
                        </button>
                        <h1>CAMPUS UNIMAYOR - BIENESTAR INSTITUCIONAL</h1>
                    </div>

                    <div className="topbar-right">
                        <div className="user-profile" onClick={(e) => { e.stopPropagation(); setShowProfile(!showProfile); }}>
                            <img 
                                src="https://ui-avatars.com/api/?name=Jorge+Leonardo&background=random&rounded=true" 
                                alt="Avatar" className="avatar" 
                            />
                            <span className="user-name">
                               {usuarioActual.nombre_usuario} <i className={`fa-solid ${showProfile ? 'fa-caret-up' : 'fa-caret-down'}`}></i>
                            </span>

   
                            <div id="profile-dropdown" className={`profile-dropdown ${showProfile ? 'show' : ''}`}>
                                
                                <div className="periodo-banner">{obtenerPeriodoActual()}</div>
                                <div className="welcome-section">
                                    <h2>
                                        <span className="blue-text">(</span>
                                        <span className="yellow-text">Bienvenido</span>
                                        <span className="blue-text">);</span>
                                    </h2>
                                    <img
                                        src={logoUnimayor}
                                        alt="Logo Unimayor"
                                        className="welcome-logo"
                                    />
                                </div>

                                <div className="profile-content-grid">

                                    <div className="profile-card-grey">
                                        <div className="profile-card-header-flex">
                                            <img src="https://ui-avatars.com/api/?name=Jorge+Leonardo&background=random&rounded=true" alt="Large" className="profile-avatar-large" />
                                            <div className="profile-text-info">
                                                <p>Buenos días</p>
                                                <h3>{usuarioActual.nombre_usuario}</h3>
                                                <p>{usuarioActual.rol_usuario}</p>
                                            </div>
                                        </div>
                                        <hr className="profile-divider" />
                                        <div className="profile-contact-grid">
                                            <div><i className="fa-solid fa-envelope"></i> {usuarioActual.correo_usuario}</div>
                                            <div><i className="fa-solid fa-location-dot"></i> Sede claustro de la encarnacion</div>
                                            <div><i className="fa-solid fa-phone"></i> +57 3165473506</div>
                                            <div><i className="fa-solid fa-calendar"></i> 00/00/0000</div>
                                            <div><i className="fa-solid fa-graduation-cap"></i> Especialista en deporte</div>
                                        </div>
                                    </div>
                                </div>

                                <div className="profile-actions">
                                    <button
                                        className="profile-btn-notificaciones"
                                        onClick={(e) => {
                                            e.stopPropagation();

                                            setShowProfile(false);
                                            setShowNotifications(true);
                                        }}
                                    >
                                        <i className="fa-solid fa-bell"></i>
                                        <span>Notificaciones</span>
                                    </button>

                                    <button
                                        className="profile-btn-logout"
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            cerrarSesion();
                                        }}
                                    >
                                        <i className="fa-solid fa-right-from-bracket"></i>
                                        <span>Cerrar sesión</span>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </header>

                <main className="content-area">
                    {renderContent()}
                </main>
                <NotificacionModal
                    open={showNotifications}
                    onClose={() => setShowNotifications(false)}
                /> 
            </div>
        </div>
    );
}

export default App;
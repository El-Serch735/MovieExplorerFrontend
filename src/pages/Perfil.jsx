import { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import './Perfil.css';

const Perfil = () => {
    const navigate = useNavigate();
    
    // Obtenemos datos del localStorage
    const token = localStorage.getItem('token');
    const role = localStorage.getItem('role');
    const email = localStorage.getItem('email');

    // Redirigir al login si no hay token (seguridad básica)
    useEffect(() => {
        if (!token) {
            navigate('/login');
        }
    }, [token, navigate]);

    const isAdmin = role === 'admin';

    return (
        <div className="perfil-container">
            {/* CABECERA: Información del Usuario */}
            <section className="user-profile-header">
                <div className="profile-avatar">
                    {email ? email.charAt(0).toUpperCase() : 'U'}
                </div>
                <div className="profile-welcome">
                    <h1>Hola, {email ? email.split('@')[0] : 'Usuario'}</h1>
                    <span className={`role-badge ${isAdmin ? 'admin' : 'user'}`}>
                        {isAdmin ? '🛡️ Administrador' : '👤 Miembro'}
                    </span>
                    <p className="profile-email">{email}</p>
                </div>
            </section>

            {/* PANEL DE ADMINISTRACIÓN (Solo visible para Admin) */}
            {isAdmin && (
                <section className="admin-dashboard-section">
                    <div className="section-header">
                        <h2>🛠️ Panel de Gestión</h2>
                        <p>Control total del catálogo y categorías</p>
                    </div>
                    
                    <div className="admin-grid">
                        <Link to="/admin/add-movie" className="admin-card">
                            <div className="admin-card-icon">➕</div>
                            <div className="admin-card-text">
                                <strong>Subir Película</strong>
                                <small>Añadir nuevo título al catálogo</small>
                            </div>
                        </Link>

                        <Link to="/admin/categories" className="admin-card">
                            <div className="admin-card-icon">📂</div>
                            <div className="admin-card-text">
                                <strong>Categorías</strong>
                                <small>Gestionar géneros y etiquetas</small>
                            </div>
                        </Link>

                        <Link to="/admin/manage-movies" className="admin-card">
                            <div className="admin-card-icon">📝</div>
                            <div className="admin-card-text">
                                <strong>Editar/Borrar</strong>
                                <small>Gestionar contenido existente</small>
                            </div>
                        </Link>
                    </div>
                </section>
            )}

            {/* SECCIÓN DE USUARIO (Accesos rápidos) */}
            <section className="quick-access-section">
                <h3>Accesos Rápidos</h3>
                <div className="quick-links-grid">
                    <Link to="/favoritos" className="quick-btn">❤️ Mis Favoritos</Link>
                    <Link to="/" className="quick-btn">🍿 Ver Cartelera</Link>
                </div>
            </section>
        </div>
    );
};

export default Perfil;

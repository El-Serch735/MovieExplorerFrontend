import { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import './Perfil.css';

const Perfil = () => {
    const [userData, setUserData] = useState({ email: '', role: '' });
    const navigate = useNavigate();
    
    // Obtenemos datos del localStorage
    const token = localStorage.getItem('token');
    const role = localStorage.getItem('role');
    const email = localStorage.getItem('email');

    useEffect(() => {
        if (!token) {
            navigate('/login');
        } else {
            setUserData({ email, role });
        }
    }, [token, navigate, email, role]);

    const isAdmin = userData.role === 'admin';

    return (
        <div className="perfil-container">
            {/* BLOQUE 1: INFORMACIÓN PERSONAL (Para todos) */}
            <section className="user-info-card">
                <div className="user-avatar">
                    {userData.email ? userData.email.charAt(0).toUpperCase() : 'U'}
                </div>
                <div className="user-details">
                    <h1>Mi Perfil</h1>
                    <p><strong>Email:</strong> {userData.email}</p>
                    <p><strong>Tipo de cuenta:</strong> 
                        <span className={`badge ${isAdmin ? 'admin-badge' : 'user-badge'}`}>
                            {isAdmin ? 'Administrador' : 'Usuario Estándar'}
                        </span>
                    </p>
                </div>
            </section>

            {/* BLOQUE 2: PANEL DE ADMINISTRACIÓN (Solo si es Admin) */}
            {isAdmin && (
                <section className="admin-panel">
                    <h2>Panel de Gestión</h2>
                    <p>Como administrador, tienes acceso a las siguientes herramientas:</p>
                    
                    <div className="admin-actions-grid">
                        <Link to="/admin/add-movie" className="admin-btn">
                            <span className="icon">🎬</span>
                            <div className="text">
                                <strong>Agregar Película</strong>
                                <small>Subir nuevo contenido</small>
                            </div>
                        </Link>

                        <Link to="/admin/manage-movies" className="admin-btn">
                            <span className="icon">✏️</span>
                            <div className="text">
                                <strong>Editar/Eliminar</strong>
                                <small>Modificar catálogo actual</small>
                            </div>
                        </Link>

                        <Link to="/admin/categories" className="admin-btn">
                            <span className="icon">📂</span>
                            <div className="text">
                                <strong>Categorías</strong>
                                <small>Gestionar géneros</small>
                            </div>
                        </Link>
                    </div>
                </section>
            )}

            {/* BLOQUE 3: ACCESOS RÁPIDOS USUARIO (Para todos) */}
            <section className="user-quick-links">
                <h3>Accesos Rápidos</h3>
                <div className="links-row">
                    <Link to="/favoritos" className="quick-link">Mis Favoritos ❤️</Link>
                    <Link to="/" className="quick-link">Explorar Catálogo 🍿</Link>
                </div>
            </section>
        </div>
    );
};

export default Perfil;

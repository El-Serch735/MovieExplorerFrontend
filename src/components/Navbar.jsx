import { Link, useNavigate } from 'react-router-dom';
import './Navbar.css';

const isAdmin = localStorage.getItem('role') === 'admin';

const Navbar = () => {
    const navigate = useNavigate();
    const token = localStorage.getItem('token');

    const handleLogout = () => {
        localStorage.removeItem('token');
        navigate('/login');
    };

    return (
        <nav className="navbar">
            <div className="nav-container">
                <Link to="/" className="logo">Movie<span>Explorer</span></Link>
                <ul className="nav-links">
                    <li><Link to="/">Catálogo</Link></li>
                    {token ? (
                        <>
                            <li><Link to="/favoritos">Favoritos</Link></li>
                            <li><Link to="/perfil">Perfil</Link></li>
                            <button onClick={handleLogout} className="btn-logout">Salir</button>
                        </>
                    ) : (
                        <>
                            <li><Link to="/login">Login</Link></li>
                            <li><Link to="/register" className="btn-register">Registro</Link></li>
                        </>
                    )}
                </ul>
            </div>
        </nav>
    );
};

export default Navbar;

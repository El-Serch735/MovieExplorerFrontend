import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import './Favoritos.css';

const Favoritos = () => {
    const [favorites, setFavorites] = useState([]);
    const [loading, setLoading] = useState(true);
    const token = localStorage.getItem('token');

    const fetchFavorites = async () => {
        try {
            const res = await fetch('http://localhost:3000/api/favorites', {
                headers: { 'Authorization': `Bearer ${token}` }
            });
            const data = await res.json();
            
            // CORRECCIÓN: Normalizamos el ID para que siempre sea accesible como .id
            const normalizedData = (Array.isArray(data) ? data : []).map(item => ({
                ...item,
                id: item.movie_id || item.id // Toma el que exista
            }));

            setFavorites(normalizedData);
        } catch (err) {
            console.error("Error cargando favoritos:", err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (token) fetchFavorites();
    }, [token]);

    const handleRemove = async (e, movieId) => {
        // CORRECCIÓN: e.stopPropagation evita que el clic "atraviese" el botón y active el Link
        e.preventDefault();
        e.stopPropagation(); 

        if (!movieId) {
            alert("Error: No se pudo encontrar el ID de la película.");
            return;
        }

        if (!window.confirm("¿Quitar de tus favoritos?")) return;

        try {
            const res = await fetch(`http://localhost:3000/api/favorites/${movieId}`, {
                method: 'DELETE',
                headers: { 
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json' 
                }
            });

            if (res.ok) {
                // Filtramos por el ID normalizado
                setFavorites(favorites.filter(fav => fav.id !== movieId));
            } else {
                alert("No se pudo eliminar de la base de datos.");
            }
        } catch (err) {
            alert("Error de conexión al eliminar");
        }
    };

    if (!token) return <div className="login-msg">Inicia sesión para ver tus favoritos.</div>;
    if (loading) return <div className="loading">Cargando tus favoritos...</div>;

    return (
        <div className="catalog-container">
            <h1 className="section-title">Mis Películas Favoritas ❤️</h1>
            
            {favorites.length > 0 ? (
                <div className="movie-grid">
                    {favorites.map(movie => (
                        /* CORRECCIÓN: Usamos movie.id como key única */
                        <div key={movie.id} className="movie-card fav-card">
                            <button 
                                className="btn-remove-fav" 
                                onClick={(e) => handleRemove(e, movie.id)}
                                title="Quitar de favoritos"
                            >
                                ❤️
                            </button>

                            <Link to={`/movie/${movie.id}`}>
                                <img src={movie.image_url} alt={movie.title} />
                                <div className="movie-info">
                                    <h3>{movie.title}</h3>
                                    <p className="rating">⭐ {movie.average_rating || 'N/A'}</p>
                                    <button className="btn-detail">Ver detalles</button>
                                </div>
                            </Link>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="no-favorites">
                    <p>Tu lista está vacía.</p>
                    <Link to="/" className="btn-submit">Explorar Películas</Link>
                </div>
            )}
        </div>
    );
};

export default Favoritos;

import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import './MovieDetail.css';

const MovieDetail = () => {
    const { id } = useParams();
    const [movie, setMovie] = useState(null);
    const [reviews, setReviews] = useState([]);
    const [newReview, setNewReview] = useState({ rating: 5, review: '' });
    const [isFavorite, setIsFavorite] = useState(false);
    
    const [editingId, setEditingId] = useState(null);
    const [editData, setEditData] = useState({ rating: 5, review: '' });

    const token = localStorage.getItem('token');
    const currentUserEmail = localStorage.getItem('email');

    useEffect(() => {
        const fetchData = async () => {
            try {
                // Cargar Película y Reseñas
                const [movieRes, reviewsRes] = await Promise.all([
                    fetch(`http://localhost:3000/api/movies/${id}`),
                    fetch(`http://localhost:3000/api/reviews/movie/${id}`)
                ]);
                
                const movieData = await movieRes.json();
                const reviewsData = await reviewsRes.json();
                
                setMovie(movieData);
                setReviews(Array.isArray(reviewsData) ? reviewsData : [reviewsData]);

                // Verificar si es favorita (solo si hay token)
                if (token) {
                    const favRes = await fetch(`http://localhost:3000/api/favorites`, {
                        headers: { 'Authorization': `Bearer ${token}` }
                    });
                    const favorites = await favRes.json();
                    const found = favorites.some(fav => fav.movie_id === parseInt(id));
                    setIsFavorite(found);
                }
            } catch (err) {
                console.error("Error cargando datos:", err);
            }
        };
        fetchData();
    }, [id, token]);

    // Función para Agregar/Quitar Favoritos
    const handleFavoriteToggle = async () => {
        if (!token) return alert("Inicia sesión para guardar favoritos");

        const method = isFavorite ? 'DELETE' : 'POST';
        const url = isFavorite 
            ? `http://localhost:3000/api/favorites/${id}` 
            : `http://localhost:3000/api/favorites`;

        try {
            const res = await fetch(url, {
                method,
                headers: { 
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}` 
                },
                body: isFavorite ? null : JSON.stringify({ movie_id: parseInt(id) })
            });

            if (res.ok) {
                setIsFavorite(!isFavorite);
            }
        } catch (err) {
            alert("Error al actualizar favoritos");
        }
    };

    const handleSubmitReview = async (e) => {
        e.preventDefault();
        try {
            const res = await fetch(`http://localhost:3000/api/reviews`, {
                method: 'POST',
                headers: { 
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}` 
                },
                body: JSON.stringify({
                    movie_id: parseInt(id),
                    rating: parseInt(newReview.rating),
                    review: newReview.review
                })
            });
            if (res.ok) {
                alert("Reseña publicada");
                window.location.reload();
            } else {
                alert("Error al publicar.");
            }
        } catch (err) { alert("Error de conexión"); }
    };

    const handleDeleteReview = async (reviewId) => {
        if (!window.confirm("¿Estás seguro de eliminar tu reseña?")) return;
        try {
            const res = await fetch(`http://localhost:3000/api/reviews/${reviewId}`, {
                method: 'DELETE',
                headers: { 
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json' 
                },
                body: JSON.stringify({ movie_id: parseInt(id) })
            });
            if (res.ok) {
                setReviews(reviews.filter(r => r.id !== reviewId));
                alert("Reseña eliminada");
            }
        } catch (err) { alert("Error al eliminar"); }
    };

    const startEdit = (rev) => {
        setEditingId(rev.id);
        setEditData({ rating: rev.rating, review: rev.review });
    };

    const handleUpdateReview = async (reviewId) => {
        try {
            const res = await fetch(`http://localhost:3000/api/reviews/${reviewId}`, {
                method: 'PUT',
                headers: { 
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}` 
                },
                body: JSON.stringify({ 
                    review: editData.review, 
                    rating: parseInt(editData.rating), 
                    movie_id: parseInt(id) 
                }) 
            });
            if (res.ok) {
                setEditingId(null);
                window.location.reload();
            }
        } catch (err) { alert("Error al editar"); }
    };

    if (!movie) return <div className="loading">Cargando...</div>;

    return (
        <div className="detail-container">
            <div className="movie-detail-main">
                <div className="movie-poster-container">
                    <img src={movie.image_url} alt={movie.title} className="movie-poster-large" />
                </div>

                <div className="movie-data-container">
                    <div className="movie-header-row">
                        <span className="movie-category-badge">{movie.category}</span>
                        {/* BOTÓN DE FAVORITOS */}
                        <button 
                            className={`btn-fav ${isFavorite ? 'active' : ''}`} 
                            onClick={handleFavoriteToggle}
                        >
                            {isFavorite ? '❤️ En favoritos' : '🤍 Añadir a favoritos'}
                        </button>
                    </div>
                    
                    <h1 className="movie-detail-title">{movie.title}</h1>
                    
                    <div className="movie-stats">
                        <div className="stat-item">
                            <span className="stat-value">⭐ {movie.average_rating || '0.00'}</span>
                            <span className="stat-label">Promedio ({movie.rating_count} votos)</span>
                        </div>
                        <div className="stat-item">
                            <span className="stat-value">📅 {movie.release_year}</span>
                            <span className="stat-label">Año de estreno</span>
                        </div>
                    </div>

                    <div className="movie-description-box">
                        <h3>Sinopsis</h3>
                        <p>{movie.description}</p>
                    </div>

                    <div className="movie-footer-info">
                        <small>Añadida por: <strong>{movie.created_by}</strong></small>
                        <small>Fecha: {new Date(movie.created_at).toLocaleDateString()}</small>
                    </div>
                </div>
            </div>
                        
            <section className="reviews-section">
                <h2>Comunidad ({reviews.length})</h2>
                
                {token ? (
                    <form className="review-form" onSubmit={handleSubmitReview}>
                        <h3>Deja tu opinión</h3>
                        <div className="form-group">
                            <label>Calificación: </label>
                            <select value={newReview.rating} onChange={e => setNewReview({...newReview, rating: e.target.value})}>
                                {[5,4,3,2,1].map(n => (
                                    <option key={n} value={n}>
                                        {"★".repeat(n) + "☆".repeat(5 - n)} ({n})
                                    </option>
                                ))}
                            </select>
                        </div>
                        <textarea 
                            placeholder="Escribe qué te pareció..." 
                            required 
                            onChange={e => setNewReview({...newReview, review: e.target.value})}
                        />
                        <button type="submit" className="btn-submit">Publicar Comentario</button>
                    </form>
                ) : (
                    <p className="login-msg">Inicia sesión para escribir una reseña.</p>
                )}

                <div className="reviews-list">
                    {reviews.length > 0 ? reviews.map(rev => (
                        <div key={rev.id} className="review-item">
                            {editingId === rev.id ? (
                                <div className="edit-box">
                                    <div className="form-group">
                                        <label>Nueva Calificación: </label>
                                        <select 
                                            value={editData.rating} 
                                            onChange={e => setEditData({...editData, rating: e.target.value})}
                                        >
                                            {[5,4,3,2,1].map(n => <option key={n} value={n}>{"★".repeat(n)} ({n})</option>)}
                                        </select>
                                    </div>
                                    <textarea 
                                        value={editData.review} 
                                        onChange={e => setEditData({...editData, review: e.target.value})}
                                    />
                                    <div className="edit-actions-buttons">
                                        <button onClick={() => handleUpdateReview(rev.id)} className="btn-save">Guardar</button>
                                        <button onClick={() => setEditingId(null)} className="btn-cancel">Cancelar</button>
                                    </div>
                                </div>
                            ) : (
                                <>
                                    <div className="review-header">
                                        <strong>{rev.user}</strong>
                                        <div className="review-meta">
                                            <span className="review-stars">{"⭐".repeat(rev.rating)}</span>
                                            {currentUserEmail === rev.user && (
                                                <div className="review-actions">
                                                    <button onClick={() => startEdit(rev)} className="btn-edit-sm" title="Editar">✏️</button>
                                                    <button onClick={() => handleDeleteReview(rev.id)} className="btn-delete-sm" title="Eliminar">🗑️</button>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                    <p>{rev.review}</p>
                                    <small>{new Date(rev.created_at).toLocaleDateString()}</small>
                                </>
                            )}
                        </div>
                    )) : <p>No hay reseñas aún. ¡Sé el primero!</p>}
                </div>
            </section>
        </div>
    );
};

export default MovieDetail;

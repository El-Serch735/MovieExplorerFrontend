import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import './AddMovie.css'; // Reutilizamos los estilos del formulario de agregar

const EditMovie = () => {
    const { id } = useParams(); // Extrae el ID de la URL (/admin/edit-movie/7)
    const navigate = useNavigate();
    const token = localStorage.getItem('token');
    const role = localStorage.getItem('role');

    const [movieData, setMovieData] = useState({
        title: '',
        description: '',
        image_url: '',
        release_year: '',
        category_id: ''
    });

    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Seguridad: Si no es admin, fuera
        if (!token || role !== 'admin') {
            navigate('/');
            return;
        }

        const loadInitialData = async () => {
            try {
                // Cargamos categorías y los datos de la peli al mismo tiempo
                const [catRes, movieRes] = await Promise.all([
                    fetch('http://localhost:3000/api/categories'),
                    fetch(`http://localhost:3000/api/movies/${id}`)
                ]);

                const cats = await catRes.json();
                const movie = await movieRes.json();

                setCategories(cats);
                setMovieData({
                    title: movie.title || '',
                    description: movie.description || '',
                    image_url: movie.image_url || '',
                    release_year: movie.release_year || '',
                    category_id: movie.category_id || movie.id_categoria || ''
                });
                setLoading(false);
            } catch (err) {
                console.error("Error cargando datos:", err);
                alert("No se pudo cargar la película");
                navigate('/admin/manage-movies');
            }
        };

        loadInitialData();
    }, [id, token, role, navigate]);

    const handleChange = (e) => {
        setMovieData({ ...movieData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!movieData.category_id || movieData.category_id === "0") {
            return alert("Por favor, selecciona una categoría válida de la lista.");
        }
        try {
            const res = await fetch(`http://localhost:3000/api/movies/${id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({
                title: movieData.title,
                description: movieData.description,
                image_url: movieData.image_url,
                release_year: Number(movieData.release_year), // Forzar número
                category_id: Number(movieData.category_id) 
                })
            });

            if (res.ok) {
                alert("Película actualizada correctamente ✨");
                navigate('/admin/manage-movies');
            } else {
                alert("Error al actualizar");
            }
        } catch (err) {
            alert("Error de conexión");
        }
    };

    if (loading) return <div className="loading">Cargando datos de la película...</div>;

    return (
        <div className="admin-form-container">
            <button onClick={() => navigate('/admin/manage-movies')} className="btn-back">⬅ Volver a Gestión</button>
            
            <div className="form-card">
                <h1>Editar Película ✏️</h1>
                <form onSubmit={handleSubmit} className="add-movie-form">
                    <div className="input-group">
                        <label>Título</label>
                        <input type="text" name="title" value={movieData.title} onChange={handleChange} required />
                    </div>

                    <div className="input-group">
                        <label>URL del Póster</label>
                        <input type="url" name="image_url" value={movieData.image_url} onChange={handleChange} required />
                    </div>

                    <div className="row">
                        <div className="input-group">
                            <label>Año</label>
                            <input type="number" name="release_year" value={movieData.release_year} onChange={handleChange} required />
                        </div>

                        <div className="input-group">
                            <label>Categoría</label>
                                <select 
                                    name="category_id" 
                                    value={movieData.category_id} 
                                    onChange={handleChange} 
                                    required
                                >
                                    <option value="" disabled>-- Selecciona Género --</option>
                                    {categories.map(cat => (
                                        <option key={cat.id} value={cat.id}>
                                            {cat.name}
                                        </option>
                                    ))}
                                </select>
                            </div>
                    </div>

                    <div className="input-group">
                        <label>Sinopsis</label>
                        <textarea name="description" value={movieData.description} onChange={handleChange} required />
                    </div>

                    <button type="submit" className="btn-submit-movie">Guardar Cambios</button>
                </form>
            </div>
        </div>
    );
};

export default EditMovie;

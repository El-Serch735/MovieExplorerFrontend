import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './AddMovie.css';

const AddMovie = () => {
    const navigate = useNavigate();
    const token = localStorage.getItem('token');
    const role = localStorage.getItem('role');

    // Estados para los datos de la película
    const [movieData, setMovieData] = useState({
        title: '',
        description: '',
        image_url: '',
        release_year: new Date().getFullYear(),
        category_id: ''
    });

    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);

    // Seguridad y Carga de Categorías
    useEffect(() => {
        if (!token || role !== 'admin') {
            navigate('/');
            return;
        }

        const fetchCategories = async () => {
            try {
                const res = await fetch('http://localhost:3000/api/categories');
                const data = await res.json();
                setCategories(Array.isArray(data) ? data : []);
                setLoading(false);
            } catch (err) {
                console.error("Error al cargar categorías", err);
            }
        };
        fetchCategories();
    }, [token, role, navigate]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setMovieData({ ...movieData, [name]: value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        // Validación básica
        if (!movieData.category_id) return alert("Por favor selecciona una categoría");

        try {
            const res = await fetch('http://localhost:3000/api/movies', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({
                    ...movieData,
                    release_year: parseInt(movieData.release_year),
                    category_id: parseInt(movieData.category_id)
                })
            });

            if (res.ok) {
                alert("¡Película agregada con éxito!");
                navigate('/perfil'); // Regresa al perfil tras el éxito
            } else {
                const error = await res.json();
                alert("Error: " + error.message);
            }
        } catch (err) {
            alert("Error de conexión con el servidor");
        }
    };

    if (loading) return <div className="loading">Preparando formulario...</div>;

    return (
        <div className="admin-form-container">
            <button onClick={() => navigate('/perfil')} className="btn-back">⬅ Volver al Perfil</button>
            
            <div className="form-card">
                <h1>Añadir Nueva Película 🎬</h1>
                <p>Completa los campos para publicar en el catálogo.</p>

                <form onSubmit={handleSubmit} className="add-movie-form">
                    <div className="input-group">
                        <label>Título</label>
                        <input type="text" name="title" placeholder="Ej: 28 Años Después" value={movieData.title} onChange={handleChange} required />
                    </div>

                    <div className="input-group">
                        <label>URL de la Imagen (Póster)</label>
                        <input type="url" name="image_url" placeholder="https://ejemplo.com" value={movieData.image_url} onChange={handleChange} required />
                    </div>

                    <div className="row">
                        <div className="input-group">
                            <label>Año de Estreno</label>
                            <input type="number" name="release_year" min="1900" max="2100" value={movieData.release_year} onChange={handleChange} required />
                        </div>

                        <div className="input-group">
                            <label>Categoría</label>
                            <select name="category_id" value={movieData.category_id} onChange={handleChange} required>
                                <option value="">Selecciona una...</option>
                                {categories.map(cat => (
                                    <option key={cat.id} value={cat.id}>{cat.name}</option>
                                ))}
                            </select>
                        </div>
                    </div>

                    <div className="input-group">
                        <label>Sinopsis / Descripción</label>
                        <textarea name="description" placeholder="Escribe de qué trata la película..." value={movieData.description} onChange={handleChange} required />
                    </div>

                    <button type="submit" className="btn-submit-movie">Publicar Película</button>
                </form>
            </div>
        </div>
    );
};

export default AddMovie;

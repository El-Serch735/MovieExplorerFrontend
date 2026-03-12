import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './ManageMovies.css';

const ManageMovies = () => {
    const [movies, setMovies] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();
    const token = localStorage.getItem('token');

    const fetchMovies = async () => {
        try {
            const res = await fetch('http://localhost:3000/api/movies');
            const data = await res.json();
            setMovies(data);
        } catch (err) {
            console.error("Error:", err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchMovies();
    }, []);

    const handleDelete = async (id) => {
        if (!window.confirm("¿Seguro que deseas eliminar esta película?")) return;
        try {
            const res = await fetch(`http://localhost:3000/api/movies/${id}`, {
                method: 'DELETE',
                headers: { 'Authorization': `Bearer ${token}` }
            });
            if (res.ok) fetchMovies();
        } catch (err) {
            alert("Error al eliminar");
        }
    };

    if (loading) return <div className="loading">Cargando catálogo...</div>;

    return (
        <div className="admin-table-container">
            <div className="table-header">
                <h1>Gestión de Películas 🎬</h1>
                <button onClick={() => navigate('/admin/add-movie')} className="btn-add-new">+ Nueva</button>
            </div>

            <div className="scroll-table">
                <table className="admin-table">
                    <thead>
                        <tr>
                            <th>Póster</th>
                            <th>Título</th>
                            <th>Categoría</th>
                            <th>Año</th>
                            <th>Acciones</th>
                        </tr>
                    </thead>
                    <tbody>
                        {movies.map(movie => (
                            <tr key={movie.id}>
                                <td><img src={movie.image_url} alt="thumb" className="table-thumb" /></td>
                                <td><strong>{movie.title}</strong></td>
                                <td><span className="table-badge">{movie.category}</span></td>
                                <td>{movie.release_year}</td>
                                <td className="table-actions">
                                    {/* Aquí podrías navegar a una página de edición similar a la de AddMovie */}
                                    <button onClick={() => navigate(`/admin/edit-movie/${movie.id}`)} className="btn-edit-table">✏️</button>
                                    <button onClick={() => handleDelete(movie.id)} className="btn-delete-table">🗑️</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default ManageMovies;

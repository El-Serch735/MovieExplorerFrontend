import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './GestionCategorias.css';

const GestionCategorias = () => {
    const [categories, setCategories] = useState([]);
    const [newCategory, setNewCategory] = useState('');
    const [loading, setLoading] = useState(true);
    
    const navigate = useNavigate();
    const token = localStorage.getItem('token');
    const role = localStorage.getItem('role');

    // Seguridad: Solo admin entra aquí
    useEffect(() => {
        if (!token || role !== 'admin') {
            navigate('/');
        } else {
            fetchCategories();
        }
    }, [token, role, navigate]);

    const fetchCategories = async () => {
        try {
            const res = await fetch('http://localhost:3000/api/categories');
            const data = await res.json();
            setCategories(Array.isArray(data) ? data : []);
        } catch (err) {
            console.error("Error cargando categorías:", err);
        } finally {
            setLoading(false);
        }
    };

    const handleAddCategory = async (e) => {
        e.preventDefault();
        if (!newCategory.trim()) return;

        try {
            const res = await fetch('http://localhost:3000/api/categories', {
                method: 'POST',
                headers: { 
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}` 
                },
                body: JSON.stringify({ name: newCategory })
            });

            if (res.ok) {
                setNewCategory('');
                fetchCategories(); // Recarga la lista
            } else {
                alert("Error al crear categoría");
            }
        } catch (err) {
            alert("Error de conexión");
        }
    };

    const handleDeleteCategory = async (id) => {
        if (!window.confirm("¿Eliminar esta categoría? Esto podría afectar a las películas asociadas.")) return;

        try {
            const res = await fetch(`http://localhost:3000/api/categories/${id}`, {
                method: 'DELETE',
                headers: { 'Authorization': `Bearer ${token}` }
            });

            if (res.ok) {
                setCategories(categories.filter(cat => cat.id !== id));
            } else {
                alert("No se puede eliminar (revisa si tiene películas asociadas)");
            }
        } catch (err) {
            alert("Error al eliminar");
        }
    };

    if (loading) return <div className="loading">Cargando categorías...</div>;

    return (
        <div className="admin-container">
            <button onClick={() => navigate('/perfil')} className="btn-back">⬅ Volver al Perfil</button>
            
            <h1 className="section-title">Gestionar Categorías 📂</h1>

            {/* Formulario para agregar */}
            <form className="add-category-form" onSubmit={handleAddCategory}>
                <input 
                    type="text" 
                    placeholder="Nombre de la nueva categoría (ej: Terror)" 
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value)}
                    required
                />
                <button type="submit" className="btn-add">Añadir Categoría</button>
            </form>

            {/* Tabla de categorías */}
            <div className="categories-table-container">
                <table className="categories-table">
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Nombre</th>
                            <th>Acciones</th>
                        </tr>
                    </thead>
                    <tbody>
                        {categories.map(cat => (
                            <tr key={cat.id}>
                                <td>#{cat.id}</td>
                                <td><strong>{cat.name}</strong></td>
                                <td>
                                    <button 
                                        className="btn-delete-cat"
                                        onClick={() => handleDeleteCategory(cat.id)}
                                    >
                                        🗑️ Eliminar
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default GestionCategorias;

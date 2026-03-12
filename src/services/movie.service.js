const API_URL = 'http://localhost:3000/api';

export const getMovies = async (categoryId = null) => {
    // Si hay categoryId, filtramos, si no, traemos todas
    const url = categoryId 
        ? `${API_URL}/movies?category=${categoryId}` 
        : `${API_URL}/movies`;
        
    const response = await fetch(url);
    if (!response.ok) throw new Error('Error al obtener películas');
    return await response.json();
};

export const getCategories = async () => {
    const response = await fetch(`${API_URL}/categories`);
    return await response.json();
};

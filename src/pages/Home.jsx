import { useEffect, useState } from 'react';
import { getMovies, getCategories } from '../services/movie.service';
import MovieCard from '../components/MovieCard';
import './Home.css';

const Home = () => {
    const [allMovies, setAllMovies] = useState([]);
    const [categories, setCategories] = useState([]);
    const [filterId, setFilterId] = useState(null); // Guardamos el ID seleccionado
    const [currentPage, setCurrentPage] = useState(1);
    const moviesPerPage = 6;

    // Carga inicial (Solo una vez)
    useEffect(() => {
        const loadData = async () => {
            try {
                const [m, c] = await Promise.all([getMovies(), getCategories()]);
                setAllMovies(Array.isArray(m) ? m : []);
                setCategories(Array.isArray(c) ? c : []);
            } catch (err) {
                console.error("Error cargando datos:", err);
            }
        };
        loadData();
    }, []);

    // LÓGICA DE FILTRADO: Buscamos el nombre de la categoría por su ID
    const selectedCategoryName = categories.find(c => c.id === filterId)?.name;
    
    const filteredMovies = filterId 
        ? allMovies.filter(m => m.category === selectedCategoryName)
        : allMovies;

    // LÓGICA DE PAGINACIÓN sobre los resultados filtrados
    const indexOfLastMovie = currentPage * moviesPerPage;
    const indexOfFirstMovie = indexOfLastMovie - moviesPerPage;
    const currentMovies = filteredMovies.slice(indexOfFirstMovie, indexOfLastMovie);
    const totalPages = Math.ceil(filteredMovies.length / moviesPerPage) || 1;

    return (
        <div className="home-container">

            <header className="hero-section">
                <div className="hero-content">
                    <h1>Explora el mundo del cine</h1>
                    <p>Encuentra tus películas favoritas, califica y comparte tu opinión con la comunidad.</p>
                    <div className="hero-boxes">
                        <div className="hero-box"><span>Populares</span></div>
                        <div className="hero-box"><span>Nuevas</span></div>
                        <div className="hero-box"><span>Próximamente</span></div>
                    </div>
                </div>
            </header>

            <header className="home-header">
                <h1>Explora el Cine</h1>
                <div className="filters">
                    <button 
                        className={`filter-chip ${filterId === null ? 'active' : ''}`}
                        onClick={() => { setFilterId(null); setCurrentPage(1); }}
                    >
                        Todas
                    </button>
                    {categories.map(cat => (
                        <button 
                            key={cat.id} 
                            className={`filter-chip ${filterId === cat.id ? 'active' : ''}`}
                            onClick={() => { setFilterId(cat.id); setCurrentPage(1); }}
                        >
                            {cat.name}
                        </button>
                    ))}
                </div>
            </header>

            <div className="movies-grid">
                {currentMovies.map(movie => (
                    <MovieCard key={movie.id} movie={movie} />
                ))}
            </div>

            {totalPages > 1 && (
                <div className="pagination">
                    <button disabled={currentPage === 1} onClick={() => setCurrentPage(p => p - 1)}>Anterior</button>
                    <span>{currentPage} / {totalPages}</span>
                    <button disabled={currentPage === totalPages} onClick={() => setCurrentPage(p => p + 1)}>Siguiente</button>
                </div>
                
            )}
            {/* SECCIÓN DE LOS 4 CUADROS (Categorías o Destacados) */}
            <section className="featured-boxes">
                <div className="f-box">
                    <div className="box-content">
                        <span className="box-icon">🔥</span>
                        <strong>Tendencias</strong>
                    </div>
                </div>
                <div className="f-box">
                    <div className="box-content">
                        <span className="box-icon">🍿</span>
                        <strong>Estrenos</strong>
                    </div>
                </div>
                <div className="f-box">
                    <div className="box-content">
                        <span className="box-icon">🏆</span>
                        <strong>Top 100</strong>
                    </div>
                </div>
                <div className="f-box">
                    <div className="box-content">
                        <span className="box-icon">🎬</span>
                        <strong>Géneros</strong>
                    </div>
                </div>
            </section>

            {/* SECCIÓN DE LOS 3 CÍRCULOS (Redes o Pasos) */}
            <section className="info-circles-container">
                <h2 className="steps-title">¿Cómo empezar?</h2>
                <div className="info-circles">
                    <div className="circle-item">
                        <div className="circle">Explora el Catálogo</div>
                    </div>
                    <div className="circle-item">
                        <div className="circle">Crea tu Cuenta</div>
                    </div>
                    <div className="circle-item">
                        <div className="circle">Deja tu Reseña</div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;

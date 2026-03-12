import './MovieCard.css';
import { Link } from 'react-router-dom';

const isAdmin = localStorage.getItem('role') === 'admin';

const MovieCard = ({ movie }) => {
    return (
        <div className="movie-card">
            <div className="movie-badge">{movie.category}</div>
            <img src={movie.image_url} alt={movie.title} />
            <div className="movie-info">
                <h3>{movie.title}</h3>
                <p>{movie.release_year}</p>
                <div className="rating">⭐ {movie.average_rating}</div>
                <button className="btn-detail"><Link to={`/movie/${movie.id}`} className="btn-detail">
                Ver detalles
            </Link></button>
            </div>
        </div>
    );
};

export default MovieCard;

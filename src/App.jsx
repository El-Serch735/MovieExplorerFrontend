import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Register from './pages/Register';
import Login from './pages/Login';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import MovieDetail from './pages/MovieDetail';
import Favoritos from './components/Favoritos';
import Perfil from './pages/Perfil';
import GestionCategorias from './components/GestionCategorias';
import AddMovie from './pages/AddMovie';
import ManageMovies from './components/ManageMovies';
import EditMovie from './pages/EditMovie';
import './App.css';

// Importaremos Login y Home después

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        {/* Ruta pública: Catálogo */}
        <Route path="/" element={<Home />} />
      
        {/* Rutas de Autenticación */}
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />

        {/* Ruta de Admin (Protegida luego) */}
        <Route path="/admin" element={<h1>Panel de Admin</h1>} />
        {/* Ruta de Detalles de Película */}
        <Route path="/movie/:id" element={<MovieDetail />} />
        <Route path="/favoritos" element={<Favoritos />} /> 
        <Route path="/perfil" element={<Perfil />} />
        <Route path="/admin/categories" element={<GestionCategorias />} />
        <Route path="/admin/add-movie" element={<AddMovie />} />
        <Route path="/admin/manage-movies" element={<ManageMovies />} />
        <Route path="/admin/edit-movie/:id" element={<EditMovie />} />

      </Routes>

      <footer className="footer-final">
          <div className="franja-color"></div>
          <div className="footer-body">
              <div className="footer-info">
                  <h2 className="footer-logo-text">Movie<span className="verde">Explorer</span></h2>
                  <p>Explora. Califica. Comparte.</p>
              </div>
              <div className="footer-copyright">
                  © 2026 Todos los derechos reservados
              </div>
          </div>
      </footer>

    </Router>
  );
}

export default App;

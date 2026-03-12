import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { login } from '../services/auth.service';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        console.log("Enviando:", { email, password }); 
        try {
            const data = await login({ email, password });
            if(data.token) {
                navigate('/');
                window.location.reload(); // Para que el Navbar detecte el token
            }
        } catch (error) {
            //alert("Credenciales incorrectas");
            console.error("Error completo:", error); // Revisa la consola del navegador (F12)
            alert(error.response?.data?.message || "Error al conectar con el servidor");
        }
    };

    return (
        <div className="auth-container">
            <form className="auth-form" onSubmit={handleLogin}>
                <h2>Iniciar Sesión</h2>
                <input type="email" placeholder="Email" onChange={e => setEmail(e.target.value)} required />
                <input type="password" placeholder="Contraseña" onChange={e => setPassword(e.target.value)} required />
                <button type="submit">Entrar</button>
            </form>
        </div>
    );
};

export default Login;

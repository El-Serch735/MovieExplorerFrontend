import { useState } from 'react';
import { register } from '../services/auth.service';
import './Register.css';

const Register = () => {
    const [formData, setFormData] = useState({ name: '', email: '', password: '' });

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await register(formData);
            alert("Registro exitoso. Ahora puedes iniciar sesión.");
            // Aquí podrías redirigir al login con un hook de router
        } catch (error) {
            alert("Error al registrarse");
        }
    };

    return (
        <div className="auth-container">
            <form className="auth-form" onSubmit={handleSubmit}>
                <h2>Crear Cuenta</h2>
                <input type="text" placeholder="Nombre" onChange={e => setFormData({...formData, name: e.target.value})} required />
                <input type="email" placeholder="Email" onChange={e => setFormData({...formData, email: e.target.value})} required />
                <input type="password" placeholder="Contraseña" onChange={e => setFormData({...formData, password: e.target.value})} required />
                <select 
                    value={formData.role} 
                    onChange={e => setFormData({...formData, role: e.target.value})}
                    style={{width: '100%', padding: '12px', marginBottom: '1rem', borderRadius: '4px'}}>
                    <option value="user">Usuario Estándar</option>
                    <option value="admin">Administrador</option>
                </select>
                <button type="submit">Registrarse</button>
            </form>
        </div>
    );
};

export default Register;

const API_URL = 'http://localhost:3000/api/users';

const getRoleFromToken = (token) => {
    try {
        const base64Url = token.split('.')[1];
        const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
        const jsonPayload = decodeURIComponent(atob(base64).split('').map(function(c) {
            return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
        }).join(''));

        return JSON.parse(jsonPayload).role; // Asegúrate que en tu backend el campo se llame "role"
    } catch (error) {
        console.error("Error decodificando token", error);
        return null;
    }
};

const getEmailFromToken = (token) => {
    try {
        const base64Url = token.split('.')[1];
        const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
        const jsonPayload = decodeURIComponent(atob(base64).split('').map(c => 
            '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2)
        ).join(''));

        // Nota: Asegúrate que tu backend guarde el campo como "email" en el token
        return JSON.parse(jsonPayload).email; 
    } catch (error) {
        return null;
    }
};

export const register = async (userData) => {
    const response = await fetch(`${API_URL}/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(userData),
    });
    if (!response.ok) throw new Error('Error en el registro');
    return await response.json();
};

export const login = async (credentials) => {
    const response = await fetch(`${API_URL}/login`, { // Asegúrate que esta sea tu ruta de login
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(credentials),
    });
    const data = await response.json();
    if (data.token) {
        localStorage.setItem('token', data.token);
        const role = getRoleFromToken(data.token);
        localStorage.setItem('role', role);
        const email = getEmailFromToken(data.token);
        localStorage.setItem('email', email);
        // localStorage.setItem('user', JSON.stringify(data.user)); // Guardamos datos del usuario (id, role, etc)
    }
    return data;
};


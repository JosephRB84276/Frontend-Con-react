import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

/*
Página: Login
Responsabilidad: Capturar credenciales, validar en cliente y simular autenticación.
Usa formulario controlado (React maneja el estado, no el DOM).
*/
export default function Login() {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({ email: '', password: '' });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError(''); // Limpia error al escribir
    };

    const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!formData.email || !formData.password) {
        setError('Por favor completa todos los campos.');
        return;
    }

    setLoading(true);
    // Simula llamada a Django (POST /api/auth/login/)
    setTimeout(() => {
        localStorage.setItem('isAuthenticated', 'true');
        localStorage.setItem('user', JSON.stringify({ 
        email: formData.email, 
        name: 'Cliente Sander' 
        }));
        setLoading(false);
      navigate('/'); // Redirige al inicio
    }, 1200);
    };

    return (
    <div className="page-login">
        <section className="Form-login">
        <h5>Inicio de sesión</h5>
        {error && <p style={{ color: '#ff6b6b', textAlign: 'center', marginBottom: '10px' }}>{error}</p>}
        
        <form onSubmit={handleSubmit}>
            <input 
            className="controls" 
            type="email" 
            name="email" 
            placeholder="Correo electrónico" 
            value={formData.email} 
            onChange={handleChange} 
            required 
            />
            <input 
            className="controls" 
            type="password" 
            name="password" 
            placeholder="Contraseña" 
            value={formData.password} 
            onChange={handleChange} 
            required 
            />
            <input 
            className="buttons" 
            type="submit" 
            value={loading ? 'Verificando...' : 'Ingresar'} 
            disabled={loading}
            />
        </form>
        
        <p><Link to="#">¿Olvidó su contraseña?</Link></p>
        <p><Link to="/register">¿No tienes una cuenta? Regístrate</Link></p>
        </section>
    </div>
    );
}
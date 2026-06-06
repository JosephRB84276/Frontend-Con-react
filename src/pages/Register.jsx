import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

/**
Página: Register
Responsabilidad: Capturar datos de nuevo usuario, validar coincidencia de contraseñas y términos.
*/
export default function Register() {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
    nombres: '', apellidos: '', tipo_doc: '', num_doc: '',
    ciudad: '', direccion: '', telefono: '', email: '',
    password: '', confirm_password: '', terms: false
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({ ...formData, [name]: type === 'checkbox' ? checked : value });
    setError('');
    };

    const handleSubmit = (e) => {
    e.preventDefault();
    
    if (formData.password !== formData.confirm_password) {
        setError('Las contraseñas no coinciden.');
        return;
    }
    if (!formData.terms) {
        setError('Debes aceptar los términos y condiciones.');
        return;
    }

    setLoading(true);
    // Simula POST a Django (/api/users/register/)
    setTimeout(() => {
        alert('Registro exitoso (simulación).\nAhora puedes iniciar sesión.');
        setLoading(false);
        navigate('/login');
    }, 1000);
    };

    return (
    <div className="page-register">
        <section className="Form-register">
        <h4>Formulario Registro</h4>
        {error && <p style={{ color: '#ff6b6b', textAlign: 'center', marginBottom: '10px' }}>{error}</p>}
        
        <form onSubmit={handleSubmit}>
            <input className="controls" type="text" name="nombres" placeholder="Nombres" value={formData.nombres} onChange={handleChange} required />
            <input className="controls" type="text" name="apellidos" placeholder="Apellidos" value={formData.apellidos} onChange={handleChange} required />

            <select className="controls" name="tipo_doc" value={formData.tipo_doc} onChange={handleChange} required>
            <option value="" disabled>Seleccione su documento</option>
            <option value="CC">Cédula de ciudadanía</option>
            <option value="CE">Cédula de extranjería</option>
            <option value="TI">Tarjeta de identidad</option>
            </select>

            <input className="controls" type="text" name="num_doc" placeholder="Número de documento" value={formData.num_doc} onChange={handleChange} required />
            <input className="controls" type="text" name="ciudad" placeholder="Ciudad" value={formData.ciudad} onChange={handleChange} required />
            <input className="controls" type="text" name="direccion" placeholder="Dirección" value={formData.direccion} onChange={handleChange} required />
            <input className="controls" type="tel" name="telefono" placeholder="Teléfono" value={formData.telefono} onChange={handleChange} required />
            <input className="controls" type="email" name="email" placeholder="Correo" value={formData.email} onChange={handleChange} required />
            <input className="controls" type="password" name="password" placeholder="Contraseña" value={formData.password} onChange={handleChange} required />
            <input className="controls" type="password" name="confirm_password" placeholder="Confirmar contraseña" value={formData.confirm_password} onChange={handleChange} required />

            <p style={{ fontSize: '14px', textAlign: 'center' }}>
            <input type="checkbox" name="terms" checked={formData.terms} onChange={handleChange} style={{ marginRight: '5px' }} />
            Estoy de acuerdo con <Link to="#">Términos y condiciones</Link>
            </p>

            <input className="buttons" type="submit" value={loading ? 'Registrando...' : 'Registrarse'} disabled={loading} />
        </form>
        
        <p><Link to="/login">¿Ya tienes una cuenta? Inicia sesión</Link></p>
        </section>
    </div>
    );
}
import { Link } from 'react-router-dom';
import { useCart } from '../../hooks/useCart';

/**
Componente: Navbar
Responsabilidad: Menú de navegación superior fijo.
*/
export default function Navbar() {
    const { cart } = useCart(); 
    const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);  

    return (
    <nav className="navbar">
        <div className="nav-container">
        <div className="nav-logo">
            <Link to="/">condimentos Sander</Link>
        </div>
        <ul className="nav-menu">
            <li><Link to="/">Inicio</Link></li>
            <li><Link to="/about">¿Quiénes somos?</Link></li>
            <li><Link to="/store">Tienda</Link></li>
            <li className="carrito-nav">
            <Link to="/cart">
                🛒 Mi carrito 
                <span className="contador">({totalItems})</span>
            </Link>
            </li>
            <li><Link to="/login">Iniciar sesión</Link></li>
            <li><Link to="/register">Registrarse</Link></li>
        </ul>
        </div>
    </nav>
    );
}
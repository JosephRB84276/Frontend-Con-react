import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../hooks/useCart';

/*
Página: Invoice (Factura)
*/
export default function Invoice() {
    const { cart, clearCart } = useCart();
    const navigate = useNavigate();
    const [order, setOrder] = useState(null);

    useEffect(() => {
    // Si no hay productos en carrito, redirige a tienda
    if (cart.length === 0 && !order) {
        navigate('/store', { replace: true });
        return;
    }

    // Genera factura simulada
    const mockOrder = {
      id: `FAC-${Math.floor(1000 + Math.random() * 9000)}`,
        date: new Date().toLocaleDateString('es-CO', { year: 'numeric', month: 'long', day: 'numeric' }),
        client: JSON.parse(localStorage.getItem('user') || '{}').name || 'Cliente Sander',
        items: [...cart],
      total: cart.reduce((acc, item) => acc + item.price * item.quantity, 0)
    };

    setOrder(mockOrder);
    clearCart(); // Vacía carrito tras "compra"
    }, []);

    if (!order) return <p style={{ padding: '4rem', textAlign: 'center' }}>Generando factura...</p>;

    return (
    <section className="carrito-container" style={{ background: '#f8f9fa', minHeight: '80vh' }}>
        <div style={{ maxWidth: '800px', margin: '2rem auto', background: 'white', padding: '2rem', borderRadius: '10px', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}>
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
            <h1 style={{ color: '#27ae60', fontSize: '2rem' }}>✅ Compra Exitosa</h1>
            <p>Gracias por tu pedido, <strong>{order.client}</strong></p>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem', padding: '1rem', background: '#f1f5f9', borderRadius: '8px' }}>
            <div>
            <p><strong>Nº Factura:</strong> #{order.id}</p>
            <p><strong>Fecha:</strong> {order.date}</p>
            </div>
            <div style={{ textAlign: 'right' }}>
            <p><strong>Estado:</strong> <span style={{ color: '#27ae60', fontWeight: 'bold' }}>Pagada</span></p>
            <p><strong>Método:</strong> Contra entrega</p>
            </div>
        </div>

        <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: '1.5rem' }}>
            <thead>
            <tr style={{ background: '#ecf0f1', borderBottom: '2px solid #ddd' }}>
                <th style={{ padding: '10px', textAlign: 'left' }}>Producto</th>
                <th style={{ padding: '10px', textAlign: 'center' }}>Empaque</th>
                <th style={{ padding: '10px', textAlign: 'center' }}>Cant.</th>
                <th style={{ padding: '10px', textAlign: 'right' }}>Subtotal</th>
            </tr>
            </thead>
            <tbody>
            {order.items.map((item, idx) => (
                <tr key={idx} style={{ borderBottom: '1px solid #eee' }}>
                <td style={{ padding: '10px' }}>{item.name}</td>
                <td style={{ padding: '10px', textAlign: 'center' }}>{item.packType}</td>
                <td style={{ padding: '10px', textAlign: 'center' }}>{item.quantity}</td>
                <td style={{ padding: '10px', textAlign: 'right' }}>${(item.price * item.quantity).toLocaleString('es-CO')}</td>
                </tr>
            ))}
            </tbody>
        </table>

        <div style={{ textAlign: 'right', fontSize: '1.4rem', fontWeight: 'bold', color: '#27ae60', marginTop: '1rem' }}>
            TOTAL: ${order.total.toLocaleString('es-CO')}
        </div>

        <div style={{ textAlign: 'center', marginTop: '2rem' }}>
            <button onClick={() => navigate('/store')} className="btn btn-primary">
            🛒 Volver a la Tienda
            </button>
        </div>
        </div>
    </section>
    );
}
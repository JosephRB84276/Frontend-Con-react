import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../hooks/useCart';

/**
Página: Store (Tienda)
Responsabilidad: Mostrar catálogo de productos con selección de empaque y cantidad.
Permite agregar productos al carrito manteniendo el estado local de cada tarjeta.

*/
export default function Store() {
    const { addToCart } = useCart();

  // Datos exactos de tu HTML original
    const products = [
    {
        id: 'pasta_aji',
        name: 'Pasta de Ají',
        image: '/imagenes/imagen2.PNG',
        options: [
        { label: 'Copa', value: 2000 },
        { label: 'Six-pack', value: 10000 },
        { label: 'Media libra', value: 4000 },
        { label: 'Libra', value: 7500 },
        { label: 'Kilo', value: 14000 },
        { label: 'Medio mega', value: 20000 },
        { label: 'Galón', value: 38000 },
        ]
    },
    {
        id: 'pasta_ajo',
        name: 'Pasta de Ajo',
        image: '/imagenes/imagen4.PNG',
        options: [
        { label: 'Copa', value: 2500 },
        { label: 'Six-pack', value: 12000 },
        { label: 'Media libra', value: 5000 },
        { label: 'Libra', value: 9000 },
        { label: 'Kilo', value: 16000 },
        { label: 'Medio mega', value: 22000 },
        { label: 'Galón', value: 40000 },
        ]
    },
    {
        id: 'adobo',
        name: 'Adobo',
        image: '/imagenes/imagen6.PNG',
        options: [
        { label: 'Copa', value: 3000 },
        { label: 'Six-pack', value: 15000 },
        { label: 'Media libra', value: 6000 },
        { label: 'Libra', value: 11000 },
        { label: 'Kilo', value: 20000 },
        { label: 'Medio mega', value: 25000 },
        { label: 'Galón', value: 45000 },
        ]
    },
    {
        id: 'miel',
        name: 'Miel',
        image: '/imagenes/imagen5.PNG',
        options: [
        { label: 'Copa', value: 3500 },
        { label: 'Six-pack', value: 18000 },
        { label: 'Media libra', value: 7000 },
        { label: 'Libra', value: 13000 },
        { label: 'Kilo', value: 25000 },
        { label: 'Medio mega', value: 30000 },
        { label: 'Galón', value: 50000 },
        ]
    },
    {
        id: 'sumo_limon',
        name: 'Sumo de Limón',
        image: '/imagenes/imagen3.PNG',
        options: [
        { label: 'Copa', value: 2500 },
        { label: 'Six-pack', value: 12000 },
        { label: 'Media libra', value: 5000 },
        { label: 'Libra', value: 9000 },
        { label: 'Kilo', value: 16000 },
        { label: 'Medio mega', value: 22000 },
        { label: 'Galón', value: 40000 },
        ]
    }
    ];

  // Estado para guardar la selección de cada producto: { id_producto: { option: valor, quantity: string } }
    const [selections, setSelections] = useState({});

    /** 
    Actualiza el empaque seleccionado para un producto específico
    */
    const handleOptionChange = (productId, value) => {
    setSelections(prev => ({
        ...prev,
        [productId]: { ...prev[productId], option: value }
    }));
    };

    const handleQuantityChange = (productId, value) => {
    setSelections(prev => ({
        ...prev,
        [productId]: { ...prev[productId], quantity: value }
    }));
    };

    const handleAddToCart = (product) => {
    const sel = selections[product.id] || { option: product.options[0].value, quantity: '1' };
    const qty = parseInt(sel.quantity, 10);

    if (isNaN(qty) || qty < 1) {
        alert('⚠️ Ingresa una cantidad válida (mínimo 1)');
        return;
    }

    const selectedOption = product.options.find(opt => opt.value == sel.option);
    
    const cartItem = {
        id: product.id,
        name: product.name,
        image: product.image,
        packType: selectedOption.label,
        price: selectedOption.value,
        quantity: qty,
      subtotal: selectedOption.value * qty
    };

    addToCart(cartItem);
    
    // Reinicia cantidad a 1 después de agregar exitosamente
    setSelections(prev => ({ ...prev, [product.id]: { ...prev[product.id], quantity: '1' } }));
    };

    return (
    <>
      {/* HERO DE TIENDA */}
        <header id="inicio" className="hero">
        <div className="hero-content">
            <h1>Condimentos Sander</h1>
            <p>"Elige, combina y lleva el mejor sazón"</p>
        </div>
        </header>

      {/* CATÁLOGO DE PRODUCTOS */}
        <section id="productos" className="productos">
        <h2 className="section-title">Tienda de Productos</h2>
        
        <div className="container">
            {products.map((product) => {
            // Valores por defecto si el usuario aún no ha interactuado
            const currentOption = selections[product.id]?.option || product.options[0].value;
            const currentQty = selections[product.id]?.quantity ?? '1';

            return (
                <article key={product.id} className="producto-card">
                <img src={product.image} alt={product.name} />
                <h3>{product.name}</h3>
                
                <label>Empaque:</label>
                <select
                    className="form-select"
                    value={currentOption}
                    onChange={(e) => handleOptionChange(product.id, e.target.value)}
                >
                    {product.options.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                        {opt.label} - ${opt.value.toLocaleString('es-CO')}
                    </option>
                    ))}
                </select>

                <label>Cantidad:</label>
                <input
                    type="number"
                    className="form-control cantidad"
                    value={currentQty}
                    min="1"
                    onChange={(e) => handleQuantityChange(product.id, e.target.value)}
                />
                
                <button
                    className="btn-secundary"
                    onClick={() => handleAddToCart(product)}
                >
                    Añadir al carrito
                </button>
                </article>
            );
            })}
        </div>

        {/* Botón flotante hacia el carrito */}
        <div style={{ textAlign: 'center', marginTop: '2rem' }}>
            <Link to="/cart" className="btn btn-primary">Mi Carrito</Link>
        </div>
        </section>
    </>
    );
}
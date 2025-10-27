import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

const ProductList = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();
  const { user, logout } = useAuth();

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/products');
      setProducts(response.data);
    } catch (error) {
      console.error('Error fetching products:', error);
    }
    setLoading(false);
  };

  const handleAddToCart = (product) => {
    addToCart(product, 1);
    alert(`${product.name} agregado al carrito`);
  };

  if (loading) {
    return <div style={styles.loading}>Cargando productos...</div>;
  }

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <h1>Productos Disponibles</h1>
        <div style={styles.headerButtons}>
          <Link to="/cart" style={styles.cartButton}>
            🛒 Carrito
          </Link>
          <button onClick={logout} style={styles.logoutButton}>
            Cerrar Sesión
          </button>
        </div>
      </header>

      <div style={styles.productsGrid}>
        {products.map(product => (
          <div key={product._id} style={styles.productCard}>
            <div style={styles.productImage}>
              {product.image ? (
                <img src={product.image} alt={product.name} />
              ) : (
                <div style={styles.placeholder}>📦</div>
              )}
            </div>
            <div style={styles.productInfo}>
              <h3>{product.name}</h3>
              <p style={styles.description}>{product.description}</p>
              <p style={styles.price}>${product.price}</p>
              <button
                onClick={() => handleAddToCart(product)}
                style={styles.addButton}
              >
                Agregar al Carrito
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const styles = {
  container: {
    minHeight: '100vh',
    background: '#f5f5f5',
    padding: '20px'
  },
  header: {
    background: 'white',
    padding: '20px',
    marginBottom: '30px',
    borderRadius: '10px',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  headerButtons: {
    display: 'flex',
    gap: '10px'
  },
  cartButton: {
    padding: '10px 20px',
    background: '#667eea',
    color: 'white',
    textDecoration: 'none',
    borderRadius: '5px',
    fontWeight: 'bold'
  },
  logoutButton: {
    padding: '10px 20px',
    background: '#f44336',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer'
  },
  productsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
    gap: '20px'
  },
  productCard: {
    background: 'white',
    borderRadius: '10px',
    overflow: 'hidden',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
    transition: 'transform 0.2s',
    ':hover': {
      transform: 'scale(1.05)'
    }
  },
  productImage: {
    width: '100%',
    height: '200px',
    background: '#f0f0f0',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  },
  placeholder: {
    fontSize: '60px'
  },
  productInfo: {
    padding: '20px'
  },
  description: {
    color: '#666',
    marginBottom: '10px'
  },
  price: {
    fontSize: '24px',
    fontWeight: 'bold',
    color: '#667eea',
    marginBottom: '15px'
  },
  addButton: {
    width: '100%',
    padding: '10px',
    background: '#667eea',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
    fontWeight: 'bold'
  },
  loading: {
    textAlign: 'center',
    padding: '50px',
    fontSize: '20px'
  }
};

export default ProductList;


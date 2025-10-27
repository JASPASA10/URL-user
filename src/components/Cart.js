import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

const Cart = () => {
  const { cart, removeFromCart, updateQuantity, getTotal, clearCart } = useCart();
  const { user } = useAuth();
  const [processing, setProcessing] = useState(false);
  const [success, setSuccess] = useState(false);

  const handlePurchase = async () => {
    if (cart.length === 0) {
      alert('El carrito está vacío');
      return;
    }

    setProcessing(true);

    try {
      const products = cart.map(item => ({
        productId: item.productId,
        quantity: item.quantity
      }));

      const response = await axios.post('http://localhost:5000/api/sales', { products });

      if (response.data) {
        setSuccess(true);
        clearCart();
        setTimeout(() => setSuccess(false), 3000);
      }
    } catch (error) {
      console.error('Error processing purchase:', error);
      alert('Error al procesar la compra');
    }

    setProcessing(false);
  };

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <h1>Carrito de Compras</h1>
        <Link to="/products" style={styles.backButton}>
          ← Volver a Productos
        </Link>
      </header>

      {success && (
        <div style={styles.success}>
          ✅ ¡Compra realizada con éxito!
        </div>
      )}

      <div style={styles.cartContent}>
        {cart.length === 0 ? (
          <div style={styles.emptyCart}>
            <p>Tu carrito está vacío</p>
            <Link to="/products" style={styles.shopButton}>
              Ir a comprar
            </Link>
          </div>
        ) : (
          <>
            <div style={styles.cartItems}>
              {cart.map(item => (
                <div key={item.productId} style={styles.cartItem}>
                  <div style={styles.itemInfo}>
                    <h3>{item.name}</h3>
                    <p style={styles.itemPrice}>${item.price} cada uno</p>
                  </div>
                  <div style={styles.itemControls}>
                    <div style={styles.quantityControls}>
                      <button
                        onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                        style={styles.quantityButton}
                      >
                        -
                      </button>
                      <span style={styles.quantity}>{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                        style={styles.quantityButton}
                      >
                        +
                      </button>
                    </div>
                    <button
                      onClick={() => removeFromCart(item.productId)}
                      style={styles.removeButton}
                    >
                      Eliminar
                    </button>
                  </div>
                  <div style={styles.itemTotal}>
                    ${(item.price * item.quantity).toFixed(2)}
                  </div>
                </div>
              ))}
            </div>

            <div style={styles.summary}>
              <h2>Resumen</h2>
              <div style={styles.summaryRow}>
                <span>Subtotal:</span>
                <span>${getTotal().toFixed(2)}</span>
              </div>
              <div style={styles.summaryRow}>
                <span>Total:</span>
                <span style={styles.total}>${getTotal().toFixed(2)}</span>
              </div>
              <button
                onClick={handlePurchase}
                disabled={processing}
                style={styles.purchaseButton}
              >
                {processing ? 'Procesando...' : 'Pagar'}
              </button>
            </div>
          </>
        )}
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
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '30px'
  },
  backButton: {
    padding: '10px 20px',
    background: '#667eea',
    color: 'white',
    textDecoration: 'none',
    borderRadius: '5px'
  },
  success: {
    background: '#4caf50',
    color: 'white',
    padding: '15px',
    borderRadius: '5px',
    marginBottom: '20px',
    textAlign: 'center',
    fontSize: '18px'
  },
  cartContent: {
    display: 'grid',
    gridTemplateColumns: '1fr 400px',
    gap: '30px'
  },
  cartItems: {
    display: 'flex',
    flexDirection: 'column',
    gap: '15px'
  },
  cartItem: {
    background: 'white',
    padding: '20px',
    borderRadius: '10px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  itemInfo: {
    flex: 1
  },
  itemPrice: {
    color: '#666',
    marginTop: '5px'
  },
  itemControls: {
    display: 'flex',
    alignItems: 'center',
    gap: '20px'
  },
  quantityControls: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px'
  },
  quantityButton: {
    padding: '5px 15px',
    background: '#667eea',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer'
  },
  quantity: {
    fontSize: '18px',
    fontWeight: 'bold'
  },
  removeButton: {
    padding: '8px 15px',
    background: '#f44336',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer'
  },
  itemTotal: {
    fontSize: '20px',
    fontWeight: 'bold',
    color: '#667eea'
  },
  summary: {
    background: 'white',
    padding: '30px',
    borderRadius: '10px',
    height: 'fit-content'
  },
  summaryRow: {
    display: 'flex',
    justifyContent: 'space-between',
    marginBottom: '15px',
    fontSize: '16px'
  },
  total: {
    fontSize: '24px',
    fontWeight: 'bold',
    color: '#667eea'
  },
  purchaseButton: {
    width: '100%',
    padding: '15px',
    background: '#4caf50',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    fontSize: '18px',
    fontWeight: 'bold',
    cursor: 'pointer',
    marginTop: '20px'
  },
  emptyCart: {
    gridColumn: '1 / -1',
    textAlign: 'center',
    padding: '50px'
  },
  shopButton: {
    display: 'inline-block',
    marginTop: '20px',
    padding: '15px 30px',
    background: '#667eea',
    color: 'white',
    textDecoration: 'none',
    borderRadius: '5px',
    fontWeight: 'bold'
  }
};

export default Cart;


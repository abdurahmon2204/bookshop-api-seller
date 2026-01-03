// src/assets/Pages/Cart/CartPage.jsx

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './Cart.css'; 

const SERVER_URL = "https://my-backend-2-1piv.onrender.com"; 

const loadCart = () => {
    try {
        const serializedCart = localStorage.getItem('shoppingCart');
        return serializedCart === null ? [] : JSON.parse(serializedCart);
    } catch (err) {
        return [];
    }
};

const saveCart = (cartItems) => {
    try {
        const serializedCart = JSON.stringify(cartItems);
        localStorage.setItem('shoppingCart', serializedCart);
    } catch (err) {
        // Xato loglari kommentlarsiz olib tashlandi
    }
};

function CartPage() {
    const [cartItems, setCartItems] = useState(loadCart);
    const [checkoutSuccess, setCheckoutSuccess] = useState(false); 
    const navigate = useNavigate();

    useEffect(() => {
        saveCart(cartItems);
    }, [cartItems]);

    const removeFromCart = (id) => {
        setCartItems(prevItems => prevItems.filter(item => item._id !== id));
    };

    const updateQuantity = (id, change) => {
        setCartItems(prevItems => {
            const updatedItems = prevItems.map(item =>
                item._id === id ? { ...item, quantity: item.quantity + change } : item
            ).filter(item => item.quantity > 0); 
            
            return updatedItems;
        });
    };

    const calculateTotal = () => {
        return cartItems.reduce((total, item) => total + (parseFloat(item.price) * item.quantity), 0);
    };
    
    const total = calculateTotal();

    const handleCheckout = () => {
        if (cartItems.length === 0) {
            alert("Savatcha bo'sh. Iltimos, kitob qo'shing.");
            return;
        }
        
        setCheckoutSuccess(true);
        setCartItems([]);
        saveCart([]); 
    };

    if (checkoutSuccess) {
        return (
            <div className="cart-page checkout-success">
                <h1 style={{color: '#28a745'}}>✅ Buyurtmangiz Qabul Qilindi!</h1>
                <p>Siz tez orada tasdiqlash xabarini olasiz.</p>
                
                <div className="summary-line total" style={{marginTop: '30px'}}>
                    <span>Yakuniy To'lov:</span>
                    <span>${total.toFixed(2)}</span>
                </div>
                
                <button onClick={() => navigate('/allbooks')} className="back-button">
                    Katalogga Qaytish
                </button>
            </div>
        );
    }

    if (cartItems.length === 0) {
        return (
            <div className="cart-page empty-cart">
                <h1>🛒 Savatcha Bo'sh</h1>
                <p>Savatingizda hozircha hech qanday kitob yo'q.</p>
                <button onClick={() => navigate('/allbooks')} className="back-button">
                    Katalogga O'tish
                </button>
            </div>
        );
    }

    return (
        <div className="cart-page">
            <h1>🛒 Savatchangiz</h1>
            
            <div className="cart-items-list">
                {cartItems.map(item => (
                    <div key={item._id} className="cart-item">
                        
                        <div className="cart-item-image-container">
                            {item.image ? (
                                <img 
                                    src={`${SERVER_URL}${item.image}`} 
                                    alt={item.title} 
                                    className="cart-item-image"
                                />
                            ) : (
                                <div className="cart-no-image-placeholder">Rasm Yo'q</div>
                            )}
                        </div>

                        <div className="cart-item-details">
                            <h3>{item.title}</h3>
                            <p className="item-price">Narxi: ${parseFloat(item.price).toFixed(2)}</p>
                            
                            <div className="quantity-control">
                                <button 
                                    onClick={() => updateQuantity(item._id, -1)}
                                    className="quantity-btn minus"
                                >
                                    -
                                </button>
                                <span className="item-quantity">{item.quantity}</span>
                                <button 
                                    onClick={() => updateQuantity(item._id, 1)}
                                    className="quantity-btn plus"
                                >
                                    +
                                </button>
                                <button 
                                    onClick={() => removeFromCart(item._id)}
                                    className="remove-btn"
                                >
                                    O'chirish
                                </button>
                            </div>

                            <p className="item-subtotal">
                                Jami: ${(parseFloat(item.price) * item.quantity).toFixed(2)}
                            </p>
                        </div>
                    </div>
                ))}
            </div>

            <div className="cart-summary">
                <h2>Hisob-kitob</h2>
                <div className="summary-line">
                    <span>Kitoblar Soni:</span>
                    <span>{cartItems.reduce((count, item) => count + item.quantity, 0)}</span>
                </div>
                <div className="summary-line total">
                    <span>Umumiy Narx:</span>
                    <span>${total.toFixed(2)}</span>
                </div>
                
                <button onClick={handleCheckout} className="checkout-btn" disabled={total === 0}>
                    🚀 Buyurtma berish
                </button>
            </div>
        </div>
    );
}

export default CartPage;
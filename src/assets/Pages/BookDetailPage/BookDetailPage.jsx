import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import "./BookDetailPage.css"; 


const loadCart = () => {
    try {
        const serializedCart = localStorage.getItem('shoppingCart');
        return serializedCart === null ? [] : JSON.parse(serializedCart);
    } catch (err) {
        console.error("Savatni yuklashda xato:", err);
        return [];
    }
};

// localStorage ga savatni saqlash
const saveCart = (cartItems) => {
    try {
        const serializedCart = JSON.stringify(cartItems);
        localStorage.setItem('shoppingCart', serializedCart);
    } catch (err) {
        console.error("Savatni saqlashda xato:", err);
    }
};

// Savatga kitob qo'shish funksiyasi (ushbu komponentadan chaqiriladi)
const handleAddToCartLogic = (book) => {
    const currentCart = loadCart();
    
    const existingItem = currentCart.find(item => item._id === book._id);

    let updatedCart;
    if (existingItem) {
        // Agar kitob mavjud bo'lsa, miqdorni oshirish
        updatedCart = currentCart.map(item =>
            item._id === book._id ? { ...item, quantity: item.quantity + 1 } : item
        );
    } else {
        // Agar kitob yangi bo'lsa, 1 miqdor bilan qo'shish
        updatedCart = [...currentCart, { ...book, quantity: 1 }];
    }
    
    saveCart(updatedCart);
    
    // Foydalanuvchiga xabar berish
    alert(`${book.title} (Narxi: $${book.price.toFixed(2)}) savatchaga qo'shildi!`);
};

// --- BookDetailPage Komponentasi ---

function BookDetailPage() {
    const { id } = useParams(); 
    
    const [book, setBook] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const navigate = useNavigate(); 
    
    const SERVER_URL = "https://my-backend-2-1piv.onrender.com"; 
    
    // Savatchaga qo'shish uchun funksiya. Asl mantiqni chaqiradi.
    const handleAddToCart = () => {
        if (book) {
            // Narxni float ga o'tkazishni kafolatlash
            const bookWithPrice = { 
                ...book, 
                price: parseFloat(book.price) 
            };
            handleAddToCartLogic(bookWithPrice);
        }
    };

    // Kitob ma'lumotlarini ID orqali API dan olish
    useEffect(() => {
        if (!id) {
            setError("Xato: Kitob ID si URL manzilida topilmadi.");
            setLoading(false);
            return; 
        }
        
        const fetchBook = async () => {
            setLoading(true);
            setError(null);

            try {
                const response = await fetch(`${SERVER_URL}/api/books/${id}`);
                
                if (!response.ok) {
                    const status = response.status;
                    let message = `HTTP xatosi! Status: ${status}.`;
                    
                    if (status === 404) {
                        message = "Kitob topilmadi (404 Not Found).";
                    } else if (status === 400) {
                        const errorData = await response.json();
                        message = `Xato: ${errorData.message || "Noto'g'ri ID formati (400 Bad Request)."}`;
                    }

                    throw new Error(message);
                }

                const data = await response.json();
                setBook(data);
            } catch (err) {
                console.error("Kitobni olishda xato:", err);
                setError(err.message || "Kitob ma'lumotlarini olishda kutilmagan xato.");
            } finally {
                setLoading(false);
            }
        };

        fetchBook();
    }, [id]); 

    if (loading) {
        return <div className="detail-loading"><h2>⏳ Kitob ma'lumotlari yuklanmoqda...</h2></div>;
    }

    if (error) {
        return (
            <div className="detail-error">
                <h2 style={{ color: 'red' }}>❌ Xato: {error}</h2>
                <p>Iltimos, URL manzilidagi kitob ID sini tekshiring.</p>
                <button onClick={() => navigate('/allbooks')} className="back-button">
                    Katalogga Qaytish
                </button>
            </div>
        );
    }

    if (!book) return null; 

    return (
        <div className="book-detail-page">
            <button onClick={() => navigate(-1)} className="back-button">
                ← Orqaga
            </button>

            <div className="detail-card">
                
                <div className="detail-image-container">
                    {book.image ? (
                        <img 
                            src={`${SERVER_URL}${book.image}`} 
                            alt={book.title} 
                            className="detail-book-image"
                        />
                    ) : (
                        <div className="no-image-placeholder detail-placeholder">Rasm Yo'q</div>
                    )}
                </div>

                <div className="detail-content">
                    <h1>{book.title}</h1>
                    <p className="author">**Muallif:** {book.author}</p>
                    <p className="isbn">**ISBN:** {book.isbn}</p>
                    <p className="description">
                        **Qisqacha Tavsif:** {book.description || "Ushbu kitob uchun tavsif mavjud emas. Ma'lumotlar bazasini yangilang."}
                    </p>

                    <div className="detail-price-section">
                        <span className="detail-price">${book.price ? parseFloat(book.price).toFixed(2) : 'Noma\'lum'}</span>
                        <span className="price-label">Narxi</span>
                    </div>

                    <button 
                        onClick={handleAddToCart} 
                        className="add-to-cart-button"
                    >
                        🛒 Savatchaga Qo'shish
                    </button>
                    
                </div>
            </div>
        </div>
    );
}

export default BookDetailPage;
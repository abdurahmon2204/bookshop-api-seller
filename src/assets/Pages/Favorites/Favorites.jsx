import React, { useState, useEffect } from 'react';
import './Favorites.css'; 

const loadFavorites = () => {
    try {
        const serializedFavorites = localStorage.getItem('favoriteBooks');
        return serializedFavorites === null ? [] : JSON.parse(serializedFavorites);
    } catch (err) {
        console.error("Error loading favorites:", err);
        return [];
    }
};

const saveFavorites = (favoriteItems) => {
    try {
        const serializedFavorites = JSON.stringify(favoriteItems);
        localStorage.setItem('favoriteBooks', serializedFavorites);
    } catch (err) {
        console.error("Error saving favorites:", err);
    }
};

// --- FavoriteBooks Komponentasi ---
function FavoriteBooks() {
    // Holatni localStorage'dan olingan sevimli kitoblar bilan boshlaymiz
    const [favorites, setFavorites] = useState(loadFavorites);

    const SERVER_URL = "https://my-backend-2-1piv.onrender.com";
    // useEffect komponenta yuklanganda sevimli kitoblarni yangilaydi
    useEffect(() => {
        setFavorites(loadFavorites());
    }, []);

    // Sevimli ro'yxatidan kitobni o'chirish
    const handleRemoveFromFavorites = (bookId) => {
        const updatedFavorites = favorites.filter(item => item._id !== bookId);
        setFavorites(updatedFavorites);
        saveFavorites(updatedFavorites);
        alert(`Kitob sevimli kitoblar ro'yxatidan o'chirildi.`);
    };

    return (
        <div className='favorites-container'>
            <h2 className='favorites-title'>💖 Sevimli Kitoblarim</h2>
            
            {favorites.length === 0 ? (
                <div className='no-favorites'>
                    <p>Hozircha sevimli kitoblar ro'yxatingiz bo'sh. Bosh sahifadan kitoblarni qo'shing!</p>
                    <a href="/">Bosh sahifaga qaytish</a>
                </div>
            ) : (
                <div className='favorites-list'>
                    {favorites.map((book) => (
                        <div key={book._id} className='favorite-card'>
                            <div className="book-image-wrapper">
                                {book.image ? (
                                    <img 
                                        src={`${SERVER_URL}${book.image}`} 
                                        alt={book.title} 
                                        className="book-image"
                                    />
                                ) : (
                                    <div className="no-image-placeholder">Rasm Yo'q</div>
                                )}
                            </div>
                            <div className="book-info">
                                <p className='book-title'>**{book.title}**</p>
                                <p className='book-author'>{book.author}</p>
                            </div>
                            <button 
                                className='remove-btn'
                                onClick={() => handleRemoveFromFavorites(book._id)}
                            >
                                Ro'yxatdan o'chirish
                            </button>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default FavoriteBooks;
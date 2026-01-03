import React, { useState, useEffect } from 'react';
import "./AllBooks.css";
import { Link } from 'react-router-dom';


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

const handleAddToFavoritesLogic = (book) => {
    const currentFavorites = loadFavorites();
    const existingIndex = currentFavorites.findIndex(item => item._id === book._id); 

    let updatedFavorites;
    if (existingIndex !== -1) {
        updatedFavorites = currentFavorites.filter(item => item._id !== book._id);
        alert(`${book.title} sevimli kitoblar ro'yxatidan olib tashlandi.`);
    } else {
        updatedFavorites = [...currentFavorites, { 
            _id: book._id, 
            title: book.title, 
            author: book.author, 
            image: book.image 
        }];
        alert(`${book.title} sevimli kitoblar ro'yxatiga qo'shildi!`);
    }
    
    saveFavorites(updatedFavorites);
    return updatedFavorites; 
};


function BookCatalogThen() {
    const [books, setBooks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [searchQuery, setSearchQuery] = useState(''); 
    const [favoriteIds, setFavoriteIds] = useState(loadFavorites().map(b => b._id)); 

    const SERVER_URL = "https://my-backend-2-1piv.onrender.com"; 

    useEffect(() => {
        fetch(`${SERVER_URL}/api/books`)
        
          .then(response => {
            if (!response.ok) {
              throw new Error(`HTTP xatosi! Status: ${response.status}`);
            }
            return response.json();
          })
          .then(data => {
            setBooks(data);
            setFavoriteIds(loadFavorites().map(b => b._id));
          })
          .catch(err => {
            console.error("Ma'lumotlarni olishda xato yuz berdi:", err);
            setError("API serveriga ulanishda yoki ma'lumotlarni olishda xato yuz berdi.");
          })
          .finally(() => {
            setLoading(false);
          });
    }, []);

    const isFavorite = (bookId) => favoriteIds.includes(bookId);

    const handleFavoriteClick = (book) => {
        const newFavorites = handleAddToFavoritesLogic(book);
        setFavoriteIds(newFavorites.map(b => b._id));
    };


    const filteredBooks = books.filter(book => {
        if (!searchQuery) return true;
        
        const query = searchQuery.toLowerCase();
        
        const titleMatch = book.title && book.title.toLowerCase().includes(query);
        const authorMatch = book.author && book.author.toLowerCase().includes(query);

        return titleMatch || authorMatch;
    });


    if (loading) {
        return <div className="loading-message"><h2>⏳ Kitoblar yuklanmoqda...</h2></div>;
    }

    if (error) {
        return <div className="error-message"><h2 style={{ color: 'red' }}>❌ Xato: {error}</h2></div>;
    }

    return (
        <div className="book-catalog-container">
            <h1>Kitoblar Katalogi ({books.length} ta kitob)</h1>
            
            <div className="search-bar-container">
                <input
                    type="text"
                    placeholder="Kitob nomi yoki muallifni qidirish..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="search-input"
                />
            </div>
            
            {filteredBooks.length === 0 ? (
                <div className="empty-message">
                    <h2>⚠️ Qidiruv natijasi topilmadi.</h2>
                    <p>"{searchQuery}" so'ziga mos kitoblar topilmadi. Boshqa so'z bilan urinib ko'ring.</p>
                </div>
            ) : (
                <div className="books-grid">
                    {filteredBooks.map((book) => {
                        const favStatus = isFavorite(book._id); 
                        
                        return (
                            <div key={book._id || book.title} className="book-card"> 
                                
                                <button 
                                    className={`favorite-btn ${favStatus ? 'is-favorite' : ''}`}
                                    onClick={() => handleFavoriteClick(book)}
                                    disabled={!book._id} 
                                >
                                    <img 
                                        src="./favorite.png" 
                                        alt="Favorite" 
                                        style={{ filter: favStatus ? 'brightness(0) saturate(100%) invert(14%) sepia(85%) saturate(7500%) hue-rotate(345deg) brightness(101%) contrast(124%)' : 'none' }}
                                    />
                                </button>
                                
                                {/* RASM QISMI */}
                                {book.image ? (
                                    <img 
                                        src={`${SERVER_URL}${book.image}`} 
                                        alt={book.title} 
                                        className="book-image"
                                    />
                                ) : (
                                    <div className="no-image-placeholder">Rasm Yo'q</div>
                                )}
                                
                                {/* MATN QISMI */}
                                <div className="book-content">
                                    {book._id ? ( 
                                        <Link to={`/bookdetailpage/${book._id}`}>{book.title}</Link>
                                    ) : (
                                        <span style={{ color: 'red' }}>{book.title} (❌ ID mavjud emas)</span>
                                    )}

                                    <p className="author">**Muallif:** {book.author}</p>
                                    <p className="price">Narxi: ${book.price ? parseFloat(book.price).toFixed(2) : 'Noma\'lum'}</p>
                                    
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}
        </div>
    );
}

export default BookCatalogThen;
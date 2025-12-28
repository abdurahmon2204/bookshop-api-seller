import React from 'react'
import './Home.css'
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import { Navigation, Pagination } from 'swiper/modules';
import Contact from '../Contact/Contact'
import { useNavigate } from 'react-router-dom';

// --- Savatga Qo'shish Mantiqi (Yordamchi Funksiyalar) ---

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
        console.error("Error saving cart:", err);
    }
};

// --- Sevimli Kitoblar Mantiqi (Yordamchi Funksiyalar) ---

const loadFavorites = () => {
    try {
        const serializedFavorites = localStorage.getItem('favoriteBooks');
        return serializedFavorites === null ? [] : JSON.parse(serializedFavorites);
    } catch (err) {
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

const handleAddToCartLogic = (book) => {
    const currentCart = loadCart();
    
    // Kitobni _id orqali qidirish
    const existingItem = currentCart.find(item => item._id === book._id); 

    let updatedCart;
    if (existingItem) {
        updatedCart = currentCart.map(item =>
            item._id === book._id ? { ...item, quantity: item.quantity + 1 } : item
        );
    } else {
        updatedCart = [...currentCart, { 
            ...book, 
            quantity: 1
        }];
    }
    
    saveCart(updatedCart);
    
    alert(`${book.title} savatchaga qo'shildi! Savatdagi jami kitob: ${updatedCart.find(item => item._id === book._id).quantity} ta.`);
};

const handleAddToFavoritesLogic = (book) => {
    const currentFavorites = loadFavorites();
    const existingIndex = currentFavorites.findIndex(item => item._id === book._id); 

    let updatedFavorites;
    if (existingIndex !== -1) {
        // Agar mavjud bo'lsa, o'chirib tashlaymiz
        updatedFavorites = currentFavorites.filter(item => item._id !== book._id);
        alert(`${book.title} sevimli kitoblar ro'yxatidan olib tashlandi.`);
    } else {
        // Agar mavjud bo'lmasa, qo'shamiz
        updatedFavorites = [...currentFavorites, { _id: book._id, title: book.title, author: book.author, image: book.image }];
        alert(`${book.title} sevimli kitoblar ro'yxatiga qo'shildi!`);
    }
    
    saveFavorites(updatedFavorites);
};


// --- Home Komponentasi ---

function Home() {
    const navigate = useNavigate();

    // Narxlar endi RAQAM (float) formatida e'lon qilingan
    const popularBooks = [
        { _id: '1', title: 'Pride and Prejudice', author: 'Jane Austen', price: 22.55, image: './book1.png' },
        { _id: '2', title: 'And then there were ', author: 'Aqarha Chistie', price: 12.55, image: './book2.png' },
        { _id: '3', title: 'White ights', author: 'Fyodor Dostoyevsky', price: 13.55, image: './book3.png' },
        { _id: '4', title: 'War and Peace', author: 'Lev Tolstoy', price: 22.55, image: './book4.png' },
        { _id: '5', title: 'Drakula', author: 'Brem Stoker', price: 8.55, image: './book5.png' },
        { _id: '6', title: '1984', author: 'George Orwell', price: 12.55, image: './book6.png' },
    ];

    // Qo'shimcha Recommendation kitoblari uchun to'liqroq ma'lumot
    const recommendedBooks = [
        { _id: '7', title: 'To Kill a Mockingbird', author: 'Harper Lee', price: 15.99, image: './card1.png', year: 1960, about: "A profound novel that explores themes of racial..." },
        { _id: '8', title: '1984', author: 'George Orwell', price: 12.55, image: './card2.png', year: 1949, about: "A dystopian tale that delves into the perils..." },
        { _id: '9', title: 'Pride and Prejudice', author: 'Jane Austen', price: 22.55, image: './card3.png', year: 1813, about: "A classic exploration of manners, morality, and ma..." },
        { _id: '10', title: 'The Great Gatsby', author: 'F. Scott Fitzgerald', price: 14.75, image: './card4.png', year: 1925, about: "A tragic narrative of love, wealth, and the elusive..." },
        { _id: '11', title: 'One Hundred Years ..', author: 'Gabriel García Márquez', price: 18.99, image: './card5.png', year: 1967, about: "A seminal work of magical realism chronicling t...." },
        { _id: '12', title: 'The Catcher in the Rye', author: 'J.D. Salinger', price: 11.50, image: './card6.png', year: 1951, about: "A poignant coming-of-age story that capture..." },
        { _id: '13', title: 'Harry Potter and the...', author: 'J.K. Rowling', price: 25.00, image: './card7.png', year: 1997, about: "The inaugural entry in a beloved series introducin....." },
        { _id: '14', title: 'Alchemist', author: 'Paulo Coelho', price: 9.99, image: './card8.png', year: 1988, about: "A classic tale about following your dream..." },
        { _id: '15', title: 'The Lord of the Rings', author: 'J.R.R. Tolkien', price: 30.00, image: './card9.png', year: 1954, about: "An epic high-fantasy novel that became one of the..." },
    ];
    
    // Yordamchi funksiya: kitobni id bo'yicha topish
    const findBook = (id) => {
        return [...popularBooks, ...recommendedBooks].find(book => book._id === id);
    };

    // Card komponentasini render qilish - "Most Popular" uchun
    const renderBookCard = (book) => {
        return (
            <div key={book._id} className="card">
                <div className="card-body">
                    <div className="card-image"><img src={book.image} alt={book.title} /></div>
                    <div className="card-titles">
                        <div className="favorite-book">
                            <img 
                                src="./favorite.png" 
                                alt="" 
                                onClick={() => handleAddToFavoritesLogic(book)} 
                                style={{cursor: 'pointer'}}
                            />
                        </div>
                        <p className='book-name'><b>{book.title}</b></p>
                        <p className='book-author'>{book.author}</p>
                        <p className='book-price'>$ {book.price.toFixed(2)}</p> 
                    </div>
                </div>
                <button 
                    className="add"
                    onClick={() => handleAddToCartLogic(book)} 
                >
                    Add to basket
                </button>
            </div>
        );
    };

    // Card komponentasini render qilish - "Recommendation" uchun
    const renderRecommendCard = (book) => {
        return (
            <div key={book._id} className="recommend-card">
                <div className="card1-image"><img src={book.image} alt={book.title} /></div>
                <div className="titles">
                    <div className="buttons">
                        {/* Sevimlilar tugmasini ulash */}
                        <button className="like" onClick={() => handleAddToFavoritesLogic(book)}>
                            <img src="./favorite.png" alt="Favorite" />
                        </button>
                        {/* Savatga qo'shish tugmasini ulash */}
                        <button className="cart" onClick={() => handleAddToCartLogic(book)}>
                            <img src="./basket.png" alt="Basket" />
                        </button>
                    </div>
                    <p className="book-name"><b>{book.title}</b></p>
                    <p className='year'>{book.year}</p>
                    <p className="book-author">{book.author}</p>
                    <p className="about">{book.about}</p>
                    {/* Narxni qo'shish */}
                    <p className='book-price-recommend'>$ {book.price.toFixed(2)}</p>
                </div>
            </div>
        );
    };


    return (
        <div className='container'>
            <div className="homepage">
                <div className="first-body">
                    <h2>Your Journey to a World of Stories Starts Here.</h2>
                    <p >Browse our vast collection of books, explore new releases, and get your hands on the latest bestsellers. Your next adventure is just a click away!</p>
                    <button className="more">Learn more</button>
                </div>
                <div className="second-body">
                    <div className="images">
                        <div className="home1"><img src="./home1.png" alt="" /></div>
                        <div className="home2"><img src="./home2.png" alt="" /></div>
                        <div className="home3"><img src="./home3.png" alt="" /></div>
                        <div className="home4"><img src="./home4.png" alt="" /></div>
                    </div>
                    <div className="third">
                        <p className='p1'>Read, Learn, Grow – Start Your Book Adventure.</p>
                        <p className='p2'>watch today’s <span className='popular'>popular</span> book</p>
                    </div>
                    <button
                        className="chat"
                        onClick={() => window.open("http://telegram.me/bookshop1chat_bot?start=from_site", "_blank")}
                    >
                        <img src="./chat.png" alt="Chat" />
                    </button>
                </div>
            </div>
            
            <div className="most-popular">
                <div className="this-week">
                    <p>This week's most popular books</p>
                    <button onClick={() => navigate('/allbooks')} className="explore">Explore more</button>
                </div>
                <div className="all-cards">
                    <div className="cards">
                        {renderBookCard(popularBooks[0])}
                        {renderBookCard(popularBooks[1])}
                        {renderBookCard(popularBooks[2])}
                    </div>
                    <div className="cards">
                        {renderBookCard(popularBooks[3])}
                        {renderBookCard(popularBooks[4])}
                        {renderBookCard(popularBooks[5])}
                    </div>
                </div>
            </div>

            <div className="this-week">
                <p>Search by categories</p>
                <button className="explore">Explore more</button>
            </div>
            <div className="swiper-container-wrapper">
                <Swiper
                    modules={[Navigation, Pagination]}
                    spaceBetween={10}
                    slidesPerView={1}
                    navigation
                    pagination={{ clickable: true }}
                >
                    <SwiperSlide className='swiper-slide-three-cards'>
                        <div className="slide-books">
                            <div className="slide-book-item">
                                <img src="./horror.png" alt="Horror" />
                                <p className="book-title-small">Horror</p>
                            </div>

                            <div className="slide-book-item">
                                <img src="./classic.png" alt="classic" />
                                <p className="book-title-small">Classic</p>
                            </div>

                            <div className="slide-book-item">
                                <img src="./romance.png" alt="romance" />
                                <p className="book-title-small">Romance</p>
                            </div>
                        </div>

                    </SwiperSlide>

                    <SwiperSlide className='swiper-slide-three-cards'>
                        <div className="slide-books">
                            <div className="slide-book-item">
                                <img src="./detective.png" alt="detective" />
                                <p className="book-title-small">Detective</p>
                            </div>

                            <div className="slide-book-item">
                                <img src="./thriller.png" alt="thriller" />
                                <p className="book-title-small">Thrilleer</p>
                            </div>

                            <div className="slide-book-item">
                                <img src="./scientific.png" alt="Scientific" />
                                <p className="book-title-small">Scientific</p>
                            </div>
                        </div>

                    </SwiperSlide>

                </Swiper>
            </div>

            <div className="body-recommandation">
                <div className="this-week">
                    <p>Recommendation </p>
                    <button className="explore">Explore more</button>
                </div>
                <div className="recommend">
                    {renderRecommendCard(recommendedBooks[0])}
                    {renderRecommendCard(recommendedBooks[1])}
                    {renderRecommendCard(recommendedBooks[2])}
                </div>
                <div className="recommend">
                    {renderRecommendCard(recommendedBooks[3])}
                    {renderRecommendCard(recommendedBooks[4])}
                    {renderRecommendCard(recommendedBooks[5])}
                </div>
                <div className="recommend">
                    {renderRecommendCard(recommendedBooks[6])}
                    {renderRecommendCard(recommendedBooks[7])}
                    {renderRecommendCard(recommendedBooks[8])}
                </div>
            </div>

            <div className="legendary">
                <div className="this-week">
                    <p>Explore the Lves of Legendary Authors</p>
                    <button className="explore">Explore more</button>
                </div>
                <div className="all-legend">
                    {/* Bu qismdagi tugmalar uchun mantiq so'ralmagan, shuning uchun o'zgarishsiz qoldi */}
                    <div className="first-all">
                        <div className="first-image1">
                            <p className='william'><b>William Shakespeare</b></p>
                            <p className='english'> An English playwright and poet, Shakespeare is often regarded as the greatest writer in the English language.</p>
                        </div>
                        <div className="second-image2">
                            <div className="image2"><img src="./rowling.png" alt="" /></div>
                            <p className='william2'><b>J.K.Rowling</b></p>
                        </div>
                    </div>
                    <div className='second-all'>
                        <div><img src="./jeyn.png" alt="" /></div>
                        <p className='william2'><b>Jane Austen</b></p>
                    </div>
                    <div className="third-all">
                        <div className="third-one">
                            <div>
                                <div><img src="./mark.png" alt="" /></div>
                                <p className='william2'><b>Mark Twen</b></p>
                            </div>
                            <div>
                                <div><img src="./charlz.png" alt="" /></div>
                                <p className='william2'><b>Charlz Dickens</b></p>
                            </div>
                        </div>
                        <div className='third-two'>
                            <div><img src="./ernest.png" alt="" /></div>
                            <p className='william2'><b>Ernest Hemingway</b></p>
                        </div>
                    </div>
                </div>
            </div>

            <section className="contact-section">
                <Contact />
            </section>
        </div>
    )
}

export default Home
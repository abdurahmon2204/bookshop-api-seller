import React from 'react'
import {Routes, Route} from 'react-router-dom'
import Navbar from './Components/Navbar.jsx'
import Home from './assets/Pages/Home/Home.jsx'
import About from './assets/Pages/About/About.jsx'
import AllBooks from './assets/Pages/AllBooks/Allbooks.jsx'
import Contact from './assets/Pages/Contact/Contact.jsx'
import Error from './assets/Pages/Error/Error.jsx'
import Footer from './assets/Pages/Footer/Footer.jsx'
import BookDetailPage from './assets/Pages/BookDetailPage/BookDetailPage.jsx'
import Cart from './assets/Pages/Cart/Cart.jsx'
import Login from './assets/Pages/Login/Login.jsx'
import SignUp from './assets/Pages/SignUp/SignUp.jsx'
import Favorites from './assets/Pages/Favorites/Favorites.jsx'

function App() {
  return (
    <div>
      <Navbar/>
      
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/allbooks' element={<AllBooks/>}/>
        <Route path='/about' element={<About/>}/>
        <Route path='/contact' element={<Contact/>}/>
        <Route path='/bookdetailpage/:id' element={<BookDetailPage/>}/>
        <Route path='/cart' element={<Cart/>}/>
        <Route path='/login' element={<Login/>}/>
        <Route path='/signup' element={<SignUp/>}/>
        <Route path="/favorites" element={<Favorites />} />
        <Route path='/*' element={<Error/>}/>
      </Routes>
      <Footer/>
    </div>
  )
}

export default App


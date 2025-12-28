import React from 'react'
import { NavLink } from 'react-router-dom'
import './Navbar.css'

function Navbar() {
  return (
    <div className='all-navbar'>
        <div className="logo">Read<span className='ly'>ly</span></div>
        <div className="navlinks">
            <NavLink to="/">Home</NavLink>
            <NavLink to="/allbooks">All Books</NavLink>
            <NavLink to="/about">About</NavLink>
            <NavLink to="/contact">Contact us</NavLink>
        </div>
        <div className="icons">
          <button className="search"><img src="./search.png" alt="Search" /></button>
          <NavLink to="/favorites" className="favorite"> 
            <img src="./favorite.png" alt="Favorites" />
          </NavLink>
          <NavLink to="/cart" className="basket"><img src="./basket.png" alt="Basket" /></NavLink>
        </div>
        <div className="login-sign">
          <NavLink to="/login" className="login">login</NavLink>
          <NavLink to="/signup" className="sign-up">sign-up</NavLink>
        </div>
    </div>
  )
}

export default Navbar
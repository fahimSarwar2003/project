import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { FaShoppingCart, FaBars, FaTimes } from "react-icons/fa";
import { useSelector } from "react-redux";  
import "./navbar.css";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const cartCount = useSelector(
    (state) => state.cart.items.reduce((acc, item) => acc + item.qty, 0)
  );

  return (
    <nav className="navbar">
      <div className="logo">
        <Link to="/">Al Karam</Link>
      </div>

      <div className="menu-icon" onClick={() => setIsOpen(!isOpen)}>
        {isOpen ? <FaTimes /> : <FaBars />}
      </div>

      <ul className={isOpen ? "nav-links active" : "nav-links"}>
        <li><NavLink className={(e)=> e.isActive ? 'red' : ''} to="/">Home</NavLink></li>
        <li><NavLink className={(e)=> e.isActive ? 'red' : ''} to="/gents">Gents</NavLink></li>
        <li><NavLink className={(e)=> e.isActive ? 'red' : ''} to="/ladies">Ladies</NavLink></li>
        <li><NavLink className={(e)=> e.isActive ? 'red' : ''} to="/kids">Kids</NavLink></li>
        <li><NavLink to="/login">Login</NavLink></li>

        
        <li className="cart-icon">
          <NavLink to="/card">
            <FaShoppingCart />
            <span className="cart-count">{cartCount}</span>
          </NavLink>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;

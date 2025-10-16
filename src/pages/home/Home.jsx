import React from "react";
import "./Home.css";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="home">
      <section className="hero">
        <div className="hero-content">
          <h1>Discover the Latest Fashion</h1>
          <p>Trendy clothes & shoes for Gents, Ladies & Kids</p>
          <Link to="/gents">
            <button className="hero-btn">Shop Now</button>
          </Link>
        </div>
      </section>

      <section className="categories">
        <h2>Shop by Category</h2>
        <div className="category-grid">

          <div className="category-card">
            <img
              src="https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=600&q=80"
              alt="Gents Clothing"
            />
            <h3>Gents</h3>
            <Link to="/gents" className="cat-link">Shop Now</Link>
          </div>

          <div className="category-card">
            <img
              src="https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=600&q=80"
              alt="Ladies Clothing"
            />
            <h3>Ladies</h3>
            <Link to="/ladies" className="cat-link">Shop Now</Link>
          </div>

          <div className="category-card">
            <img
               src="https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" 
  alt="Kids Clothing"
            />
            <h3>Kids</h3>
            <Link to="/kids" className="cat-link">Shop Now</Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;

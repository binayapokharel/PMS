import React from 'react'
import "./Home.css"
import Navbar from '../../Components/Navbar/Navbar.jsx'
const Home = () => {
  const product = {
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=300&fit=crop",
    name: "Premium Wireless Headphones",
    description: "High-quality wireless headphones with active noise cancellation, 30-hour battery life, and premium sound quality. Perfect for music lovers and professionals who demand excellence."
  };

  const handleViewDetails = () => {
    alert('Product details coming soon!');
  };

  return (
    <>
    <Navbar />
    <div className="home-container">
      <div className="page-title">Home</div>
      
      <div className="product-card">
        <div className="image-container">
          <img 
            src={product.image} 
            alt={product.name} 
            className="product-image"
          />
        </div>
        
        <div className="card-content">
          <h2 className="product-name">{product.name}</h2>
          <p className="product-description">
            {product.description}
          </p>
          <button className="btn-primary" onClick={handleViewDetails}>
            View Details
          </button>
        </div>
      </div>
    </div>
    </>
  );
};

export default Home
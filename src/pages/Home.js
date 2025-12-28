import React from "react";
import "./Home.css";
import { useNavigate } from "react-router-dom";
import backgroundImage from './image.jpg'; // Add your image here

function Home() {
  const navigate = useNavigate();
  return (
    <div className="home">
      <header 
        className="hero" 
        style={{ 
          backgroundImage: `url(${backgroundImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        <div className="hero-content">
          <h1> <span className="highlight">Welcome to Restaurant Hub</span></h1>
          <p className="tagline">
            Your one-stop solution for managing restaurants effortlessly.
          </p>
          <button onClick={() => navigate("/login")} className="cta-button">
            Get Started
          </button>
        </div>
      </header>
      
      <section className="features">
        <h2 className="section-title">Why Choose Us?</h2>
        <div className="feature-cards">
          <div className="feature-card">
            <img 
          src="https://cdn-icons-png.flaticon.com/512/3135/3135713.png"
              alt="Management Icon" 
              className="feature-icon"
            />
            <h3>Easy Management</h3>
            <p>Streamline operations and manage your restaurant efficiently.</p>
          </div>
          <div className="feature-card">
            <img 
          src="https://cdn-icons-png.flaticon.com/512/3595/3595450.png" 
              alt="Analytics Icon" 
              className="feature-icon"
            />
            <h3>Real-Time Analytics</h3>
            <p>Get insightful data to make better business decisions.</p>
          </div>
          <div className="feature-card">
            <img 
               src="https://cdn-icons-png.flaticon.com/512/2922/2922506.png"

              alt="Customer Icon" 
              className="feature-icon"
            />
            <h3>Enhanced Experience</h3>
            <p>Improve customer satisfaction with a seamless experience.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
export default Home;
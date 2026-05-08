import React from 'react';
import './App.css';
import { FaWhatsapp } from 'react-icons/fa';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <nav>
          <div className="logo">
            <img src="/images/logo.png" alt="Pastor Israel Frozen Food" />
          </div>
          <ul>
            <li><a href="#home">Home</a></li>
            <li><a href="#products">Products</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </nav>
      </header>

      <section id="home" className="home-section">
        <div className="hero-image">
          <h1>Welcome to Pastor Israel Frozen Food</h1>
          <p>Fresh and Quality Frozen Foods Delivered to You</p>
        </div>
      </section>

      <section id="products" className="products-section">
        <div className="product-gallery">
          <div className="product-item">
            <img src="/images/fish.jpg" alt="Fish" />
            <p>Fresh Fish</p>
          </div>
          <div className="product-item">
            <img src="/images/smoked_fish.jpg" alt="Smoked Fish" />
            <p>Smoked Fish</p>
          </div>
          <div className="product-item">
            <img src="/images/salmon.jpg" alt="Salmon" />
            <p>Superb Norwegian Salmon</p>
          </div>
          <div className="product-item">
            <img src="/images/prawns.jpg" alt="Prawns" />
            <p>Prawns</p>
          </div>
        </div>
      </section>

      <section id="tiktok" className="tiktok-section">
        <h2>Check Out Our Products on TikTok!</h2>
        <div className="tiktok-widget">
          <blockquote className="tiktok-embed" cite="https://www.tiktok.com/@olatunde0010" data-video-id="7065924205636355329" style={{ maxWidth: '325px', minWidth: '325px' }}>
            <section>Loading...</section>
          </blockquote>
        </div>
      </section>

      <section id="contact" className="contact-section">
        <h2>Contact Us</h2>
        <p>For orders and inquiries, reach us directly via WhatsApp</p>
        <a href="https://wa.me/08091469114?text=I%20would%20like%20to%20place%20an%20order" className="whatsapp-button">
          <FaWhatsapp /> Message us on WhatsApp
        </a>
      </section>

      <footer>
        <p>&copy; 2026 Pastor Israel Frozen Food. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
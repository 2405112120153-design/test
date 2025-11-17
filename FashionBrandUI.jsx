import React, { useState } from 'react';
import './FashionBrandUI.css';

const FashionBrandUI = () => {
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');

  const collections = [
    { id: 1, name: 'Elegant Sarees', price: '₹2,999', icon: '👗' },
    { id: 2, name: 'Fusion Wear', price: '₹1,999', icon: '🎀' },
    { id: 3, name: 'Bridal Edit', price: '₹4,999', icon: '💄' },
    { id: 4, name: 'Festive Vibes', price: '₹3,499', icon: '✨' },
    { id: 5, name: 'Premium Line', price: '₹5,999', icon: '👑' },
  ];

  const collectionFeatures = [
    { title: 'Heritage Collection', description: 'Traditional designs with modern aesthetics, crafted with premium fabrics' },
    { title: 'Contemporary Edit', description: 'Bold, trendy pieces for the modern fashion enthusiast' },
    { title: 'Sustainable Fashion', description: 'Eco-friendly materials and ethical production practices' },
  ];

  const handleSubscribe = (e) => {
    e.preventDefault();
    console.log('Subscribed:', { email, name });
    setEmail('');
    setName('');
  };

  return (
    <div className="fashion-brand-ui">
      {/* Header */}
      <header className="header">
        <div className="logo">✨ SHUBHSWAG</div>
        <nav className="nav">
          <a href="#home">HOME</a>
          <a href="#collection">COLLECTION</a>
          <a href="#collections">COLLECTIONS</a>
          <a href="#about">ABOUT US</a>
          <a href="#contact">CONTACT</a>
        </nav>
        <div className="header-icons">
          <a href="#search">🔍</a>
          <a href="#profile">👤</a>
          <a href="#cart">🛍️</a>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-image-card">
          <span>👗</span>
        </div>
        <div className="hero-image-card">
          <span>👔</span>
        </div>
        <div className="hero-image-card hero-center">
          <div className="hero-center-logo">SHUBHSWAG</div>
        </div>
        <div className="hero-image-card">
          <span>💎</span>
        </div>
        <div className="hero-image-card">
          <span>✨</span>
        </div>
      </section>

      {/* Featured Collections */}
      <section className="featured">
        <h2 className="section-title">FEATURED COLLECTIONS</h2>
        <div className="collections-grid">
          {collections.map((collection) => (
            <div key={collection.id} className="collection-card">
              <div className="collection-image">{collection.icon}</div>
              <div className="collection-info">
                <div className="collection-name">{collection.name}</div>
                <div className="collection-price">{collection.price}</div>
                <button className="view-btn">VIEW</button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* About & Collections */}
      <section className="about-collections">
        <div className="about-box">
          <h2 className="about-title">ABOUT US</h2>
          <div className="about-image">👥</div>
          <p className="about-text">
            ShubhSwag brings you the finest curated collection of traditional and contemporary fashion. Our mission is to celebrate Indian heritage through premium quality garments and accessories.
          </p>
        </div>

        <div className="about-box">
          <div className="collection-columns">
            {collectionFeatures.map((feature, index) => (
              <div key={index} className="collection-column-item">
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="about-box">
          <div className="testimonial">
            <h3 className="testimonial-title">Stay Updated</h3>
            <p className="testimonial-text">
              Subscribe to our newsletter for exclusive offers and new collection launches.
            </p>
            <form onSubmit={handleSubscribe}>
              <input
                type="email"
                className="testimonial-input"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <input
                type="text"
                className="testimonial-input"
                placeholder="Full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
              <button type="submit" className="testimonial-btn">
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div>
          <h3>About ShubhSwag</h3>
          <p>Discover the perfect blend of tradition and modernity with our exclusive collection of premium fashion.</p>
          <div className="footer-social">
            <a href="https://facebook.com">f</a>
            <a href="https://linkedin.com">🔗</a>
            <a href="https://twitter.com">📱</a>
            <a href="https://instagram.com">📷</a>
          </div>
        </div>
        <div>
          <h3>Quick Links</h3>
          <a href="#home">Home</a>
          <a href="#collections">Collections</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </div>
        <div>
          <h3>Customer Service</h3>
          <a href="#track">Track Order</a>
          <a href="#returns">Return Policy</a>
          <a href="#faq">FAQ</a>
          <a href="#shipping">Shipping Info</a>
        </div>
        <div>
          <h3>Contact</h3>
          <a href="mailto:support@shubhswag.com">support@shubhswag.com</a>
          <a href="tel:+919876543210">+91 (XXX) XXX-XXXX</a>
          <a href="#location">Chennai, India</a>
          <p style={{ marginTop: '20px', fontSize: '11px', color: '#999' }}>
            © 2025 ShubhSwag. All rights reserved.
          </p>
        </div>
        <div className="footer-bottom">
          <p>Designed with ❤️ for fashion enthusiasts | Privacy Policy | Terms & Conditions</p>
        </div>
      </footer>
    </div>
  );
};

export default FashionBrandUI;
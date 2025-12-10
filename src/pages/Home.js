import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import Gallery from '../components/Gallery';
import './Home.css';

const Home = () => {
  const [snowflakes, setSnowflakes] = useState([]);

  useEffect(() => {
    // Create snowflakes
    const flakes = Array.from({ length: 30 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      animationDuration: 5 + Math.random() * 10,
      animationDelay: Math.random() * 5,
      fontSize: 10 + Math.random() * 20
    }));
    setSnowflakes(flakes);
  }, []);

  return (
    <>
      <SEO 
        title="Home"
        description="Welcome to Christmas Bakery - Your destination for festive cakes, pastries, and holiday treats. Fresh baked goods delivered with love this Christmas season."
        keywords="christmas bakery, holiday cakes, festive pastries, christmas desserts, holiday baking, fresh cakes"
      />
      
      {/* Snowflakes */}
      {snowflakes.map(flake => (
        <div
          key={flake.id}
          className="snowflake"
          style={{
            left: `${flake.left}%`,
            animationDuration: `${flake.animationDuration}s`,
            animationDelay: `${flake.animationDelay}s`,
            fontSize: `${flake.fontSize}px`
          }}
        >
          ❄
        </div>
      ))}

      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <div className="hero-content fade-in-up">
            <span className="hero-badge">BEYOND THE BITE</span>
            <h1 className="hero-title">
              🎅 Welcome to Christmas Bakery 🎄
            </h1>
            <p className="hero-subtitle">
              Spreading Holiday Cheer, One Delicious Treat at a Time!
            </p>
            <p className="hero-description">
              Indulge in our festive collection of handcrafted cakes and pastries, 
              baked fresh daily with love and the finest ingredients. Experience the magic 
              of Christmas in every bite!
            </p>
            <div className="hero-buttons">
              <Link to="/cakes" className="btn btn-primary">
                View Our Cakes 🎂
              </Link>
              <Link to="/pastries" className="btn btn-secondary">
                Browse Pastries 🥐
              </Link>
            </div>
            <div className="hero-stats">
              <div className="stat">
                <div className="stat-number">500+</div>
                <div className="stat-label">Happy Customers</div>
              </div>
              <div className="stat">
                <div className="stat-number">50+</div>
                <div className="stat-label">Unique Flavors</div>
              </div>
              <div className="stat">
                <div className="stat-number">100%</div>
                <div className="stat-label">Natural Ingredients</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <div className="container">
          <h2 className="section-title">Why Choose Us?</h2>
          <div className="grid-3">
            <div className="card feature-card">
              <div className="feature-icon">🎄</div>
              <h3>Christmas Special</h3>
              <p>Exclusive festive flavors and decorations that capture the magic of the season</p>
            </div>
            <div className="card feature-card">
              <div className="feature-icon">🥖</div>
              <h3>Fresh Daily</h3>
              <p>All our products are baked fresh every morning using premium ingredients</p>
            </div>
            <div className="card feature-card">
              <div className="feature-icon">⭐</div>
              <h3>Custom Orders</h3>
              <p>Personalized cakes and treats for your special holiday celebrations</p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Promises Section */}
      <section className="promises-section">
        <div className="container">
          <div className="promises-header">
            <span className="promises-label">OUR CHRISTMAS PROMISES</span>
            <h2 className="promises-title">Redefining Holiday Baking Standards</h2>
          </div>
          <div className="promises-grid">
            <div className="promise-card">
              <div className="promise-icon">✨</div>
              <h3>100% Premium Ingredients</h3>
              <p>Only the finest butter, Belgian chocolate, and farm-fresh eggs in every creation</p>
            </div>
            <div className="promise-card">
              <div className="promise-icon">🌿</div>
              <h3>100% No Artificial Colors</h3>
              <p>Natural food colors and extracts for beautiful, safe, and delicious treats</p>
            </div>
            <div className="promise-card">
              <div className="promise-icon">🎂</div>
              <h3>Freshly Baked Daily</h3>
              <p>Every item baked to order, ensuring maximum freshness and flavor</p>
            </div>
            <div className="promise-card">
              <div className="promise-icon">❄️</div>
              <h3>100% Preservative-Free</h3>
              <p>Pure, honest baking without additives or preservatives</p>
            </div>
          </div>
        </div>
      </section>

      {/* What Makes Us Different */}
      <section className="difference-section">
        <div className="container">
          <h2 className="section-title">We're Not Just Different, We're Better</h2>
          <div className="difference-grid">
            <div className="difference-column what-we-use">
              <div className="column-header">
                <span className="check-icon">✓</span>
                <h3>We Use Only Natural Ingredients</h3>
              </div>
              <ul className="difference-list">
                <li>✓ Premium Quality Butter & Cream</li>
                <li>✓ Belgian Couverture Chocolate</li>
                <li>✓ Farm-Fresh Eggs & Dairy</li>
                <li>✓ Natural Vanilla Extract</li>
                <li>✓ Organic Fruits & Nuts</li>
                <li>✓ No Artificial Colors</li>
                <li>✓ Freshly Baked Every Day</li>
                <li>✓ 100% Preservative-Free</li>
              </ul>
            </div>
            <div className="difference-column what-others-use">
              <div className="column-header">
                <span className="cross-icon">✗</span>
                <h3>What Other Bakers Use</h3>
              </div>
              <ul className="difference-list">
                <li>✗ Low-Grade Margarine</li>
                <li>✗ Compound Chocolate</li>
                <li>✗ Powdered Egg Mix</li>
                <li>✗ Artificial Vanilla Flavor</li>
                <li>✗ Canned Fruits & Toppings</li>
                <li>✗ Synthetic Food Colors</li>
                <li>✗ Pre-Made Cake Mixes</li>
                <li>✗ Contains Preservatives</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="featured">
        <div className="container">
          <h2 className="section-title">Featured Holiday Treats</h2>
          <p className="section-subtitle">Our most popular items this season</p>
          
          <div className="grid-2">
            <div className="card product-card">
              <div className="product-image">🎂</div>
              <h3>Christmas Celebration Cake</h3>
              <p>A show-stopping 3-layer red velvet cake with cream cheese frosting, decorated with festive holly and berries</p>
              <div className="product-price">$45.99</div>
              <Link to="/cakes" className="btn btn-primary">See All Cakes</Link>
            </div>
            
            <div className="card product-card">
              <div className="product-image">🥐</div>
              <h3>Gingerbread Croissants</h3>
              <p>Buttery, flaky croissants infused with warm gingerbread spices and topped with sweet glaze</p>
              <div className="product-price">$4.99</div>
              <Link to="/pastries" className="btn btn-primary">See All Pastries</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Instagram Gallery */}
      <Gallery />

      {/* Testimonials */}
      <section className="testimonials">
        <div className="container">
          <h2 className="section-title">What Our Customers Say</h2>
          <div className="grid-3">
            <div className="card testimonial-card">
              <div className="stars">⭐⭐⭐⭐⭐</div>
              <p>"The best Christmas cake I've ever tasted! Absolutely magical!"</p>
              <p className="customer-name">- Sarah M.</p>
            </div>
            <div className="card testimonial-card">
              <div className="stars">⭐⭐⭐⭐⭐</div>
              <p>"Their gingerbread pastries are to die for. A new holiday tradition!"</p>
              <p className="customer-name">- John D.</p>
            </div>
            <div className="card testimonial-card">
              <div className="stars">⭐⭐⭐⭐⭐</div>
              <p>"Beautiful decorations and incredible taste. Highly recommended!"</p>
              <p className="customer-name">- Emily R.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="cta">
        <div className="container">
          <h2>🎁 Order Your Holiday Treats Today! 🎁</h2>
          <p>Limited quantities available - Reserve your favorites now!</p>
          <div className="cta-buttons">
            <Link to="/cakes" className="btn btn-primary">Order Cakes</Link>
            <Link to="/pastries" className="btn btn-secondary">Order Pastries</Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;

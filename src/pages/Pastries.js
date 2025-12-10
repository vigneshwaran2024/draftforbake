import React, { useState } from 'react';
import SEO from '../components/SEO';
import './Pastries.css';

const Pastries = () => {
  const [filter, setFilter] = useState('all');

  const pastries = [
    {
      id: 1,
      name: 'Gingerbread Croissants',
      category: 'croissants',
      description: 'Buttery, flaky croissants infused with warm gingerbread spices, topped with sweet vanilla glaze.',
      price: 4.99,
      emoji: '🥐',
      popular: true
    },
    {
      id: 2,
      name: 'Peppermint Bark Danish',
      category: 'danish',
      description: 'Tender Danish pastry filled with white chocolate and crushed peppermint candy.',
      price: 5.49,
      emoji: '🍬',
      popular: true
    },
    {
      id: 3,
      name: 'Christmas Cinnamon Rolls',
      category: 'rolls',
      description: 'Extra-large cinnamon rolls with cream cheese frosting and festive red and green sprinkles.',
      price: 6.99,
      emoji: '🌀',
      popular: true
    },
    {
      id: 4,
      name: 'Chocolate Babka',
      category: 'specialty',
      description: 'Traditional Eastern European pastry swirled with rich chocolate and topped with streusel.',
      price: 7.99,
      emoji: '🍫',
      popular: false
    },
    {
      id: 5,
      name: 'Cranberry Orange Scones',
      category: 'scones',
      description: 'Buttery scones studded with dried cranberries and fresh orange zest, with orange glaze.',
      price: 3.99,
      emoji: '🍊',
      popular: true
    },
    {
      id: 6,
      name: 'Almond Croissants',
      category: 'croissants',
      description: 'Classic French croissants filled with almond cream and topped with sliced almonds.',
      price: 5.99,
      emoji: '🥐',
      popular: false
    },
    {
      id: 7,
      name: 'Apple Strudel',
      category: 'specialty',
      description: 'Flaky phyllo pastry filled with spiced apples, raisins, and walnuts, dusted with powdered sugar.',
      price: 6.49,
      emoji: '🍎',
      popular: false
    },
    {
      id: 8,
      name: 'Cheese Danish',
      category: 'danish',
      description: 'Traditional Danish with sweet cream cheese filling and fruit topping.',
      price: 4.99,
      emoji: '🧀',
      popular: false
    },
    {
      id: 9,
      name: 'Eggnog Cream Puffs',
      category: 'specialty',
      description: 'Light choux pastry filled with eggnog-flavored custard and dusted with nutmeg.',
      price: 5.99,
      emoji: '🥛',
      popular: true
    },
    {
      id: 10,
      name: 'Maple Pecan Sticky Buns',
      category: 'rolls',
      description: 'Sweet rolls topped with maple syrup glaze and toasted pecans.',
      price: 6.49,
      emoji: '🍁',
      popular: false
    },
    {
      id: 11,
      name: 'Chocolate Hazelnut Croissants',
      category: 'croissants',
      description: 'Buttery croissants filled with rich chocolate hazelnut spread.',
      price: 5.49,
      emoji: '🌰',
      popular: false
    },
    {
      id: 12,
      name: 'Blueberry Scones',
      category: 'scones',
      description: 'Classic scones bursting with fresh blueberries and topped with vanilla glaze.',
      price: 3.99,
      emoji: '🫐',
      popular: false
    },
    {
      id: 13,
      name: 'Cherry Almond Danish',
      category: 'danish',
      description: 'Flaky Danish topped with sweet cherry preserves and almond cream.',
      price: 5.29,
      emoji: '🍒',
      popular: false
    },
    {
      id: 14,
      name: 'Pumpkin Spice Rolls',
      category: 'rolls',
      description: 'Soft rolls swirled with pumpkin spice filling and topped with cream cheese frosting.',
      price: 6.49,
      emoji: '🎃',
      popular: false
    },
    {
      id: 15,
      name: 'Pistachio Bear Claws',
      category: 'specialty',
      description: 'Almond pastry filled with pistachio cream and shaped like bear claws.',
      price: 6.99,
      emoji: '🐻',
      popular: false
    }
  ];

  const filteredPastries = filter === 'all' 
    ? pastries 
    : filter === 'popular'
    ? pastries.filter(pastry => pastry.popular)
    : pastries.filter(pastry => pastry.category === filter);

  return (
    <>
      <SEO 
        title="Christmas Pastries"
        description="Discover our delicious selection of Christmas pastries. Fresh croissants, Danish, cinnamon rolls, and more festive treats baked daily with premium ingredients."
        keywords="christmas pastries, holiday pastries, croissants, danish pastry, cinnamon rolls, scones, fresh baked pastries"
      />

      <div className="pastries-page">
        <div className="page-header">
          <div className="container">
            <h1 className="page-title">🥐 Our Christmas Pastries 🎄</h1>
            <p className="page-subtitle">Fresh-baked daily with the finest ingredients</p>
          </div>
        </div>

        <div className="container">
          <div className="filter-section">
            <h3>Filter by Type:</h3>
            <div className="filter-buttons">
              <button 
                className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
                onClick={() => setFilter('all')}
              >
                All Pastries
              </button>
              <button 
                className={`filter-btn ${filter === 'popular' ? 'active' : ''}`}
                onClick={() => setFilter('popular')}
              >
                ⭐ Popular
              </button>
              <button 
                className={`filter-btn ${filter === 'croissants' ? 'active' : ''}`}
                onClick={() => setFilter('croissants')}
              >
                🥐 Croissants
              </button>
              <button 
                className={`filter-btn ${filter === 'danish' ? 'active' : ''}`}
                onClick={() => setFilter('danish')}
              >
                🥮 Danish
              </button>
              <button 
                className={`filter-btn ${filter === 'rolls' ? 'active' : ''}`}
                onClick={() => setFilter('rolls')}
              >
                🌀 Rolls
              </button>
              <button 
                className={`filter-btn ${filter === 'scones' ? 'active' : ''}`}
                onClick={() => setFilter('scones')}
              >
                🍪 Scones
              </button>
              <button 
                className={`filter-btn ${filter === 'specialty' ? 'active' : ''}`}
                onClick={() => setFilter('specialty')}
              >
                ✨ Specialty
              </button>
            </div>
          </div>

          <div className="products-grid">
            {filteredPastries.map(pastry => (
              <div key={pastry.id} className="card product-item fade-in-up">
                {pastry.popular && <div className="popular-badge">⭐ Popular</div>}
                <div className="product-badge">Fresh Baked</div>
                <div className="product-emoji-wrapper">
                  <div className="product-emoji">{pastry.emoji}</div>
                </div>
                <h3>{pastry.name}</h3>
                <p className="product-description">{pastry.description}</p>
                <div className="product-details">
                  <div className="detail-item">
                    <span className="detail-icon">✨</span>
                    <span className="quality">Premium Quality</span>
                  </div>
                </div>
                <div className="product-footer">
                  <span className="price">${pastry.price}</span>
                  <button className="btn btn-primary">Order Now</button>
                </div>
              </div>
            ))}
          </div>

          {filteredPastries.length === 0 && (
            <div className="no-results">
              <p>No pastries found in this category.</p>
            </div>
          )}

          <div className="bulk-order-cta">
            <div className="card">
              <h2>🎁 Planning a Party?</h2>
              <p>Order a dozen or more pastries and get 15% off! Perfect for holiday gatherings, office parties, and family celebrations.</p>
              <button className="btn btn-secondary">Contact for Bulk Orders</button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Pastries;

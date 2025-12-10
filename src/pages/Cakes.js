import React, { useState } from 'react';
import SEO from '../components/SEO';
import './Cakes.css';

const Cakes = () => {
  const [filter, setFilter] = useState('all');

  const cakes = [
    {
      id: 1,
      name: 'Christmas Celebration Cake',
      category: 'christmas',
      description: 'A stunning 3-layer red velvet cake with cream cheese frosting, adorned with festive holly, berries, and edible gold snowflakes.',
      price: 45.99,
      emoji: '🎂',
      serves: '12-15'
    },
    {
      id: 2,
      name: 'Gingerbread Layer Cake',
      category: 'christmas',
      description: 'Moist gingerbread cake layers with cinnamon buttercream, decorated with gingerbread cookies and white chocolate drizzle.',
      price: 42.99,
      emoji: '🎄',
      serves: '10-12'
    },
    {
      id: 3,
      name: 'Peppermint Chocolate Cake',
      category: 'chocolate',
      description: 'Rich chocolate cake infused with peppermint, topped with chocolate ganache and crushed candy canes.',
      price: 48.99,
      emoji: '🍫',
      serves: '12-15'
    },
    {
      id: 4,
      name: 'Snowy White Forest Cake',
      category: 'vanilla',
      description: 'Light vanilla sponge with cherry filling, whipped cream frosting, and white chocolate shavings resembling snow.',
      price: 44.99,
      emoji: '❄️',
      serves: '10-12'
    },
    {
      id: 5,
      name: 'Eggnog Spice Cake',
      category: 'christmas',
      description: 'Traditional eggnog-flavored cake with nutmeg cream cheese frosting and caramel drizzle.',
      price: 41.99,
      emoji: '🥛',
      serves: '10-12'
    },
    {
      id: 6,
      name: 'Red Velvet Santa Cake',
      category: 'christmas',
      description: 'Classic red velvet with white cream cheese frosting, decorated to look like Santa\'s jolly face.',
      price: 46.99,
      emoji: '🎅',
      serves: '12-15'
    },
    {
      id: 7,
      name: 'Chocolate Yule Log',
      category: 'chocolate',
      description: 'Traditional French bûche de Noël with rich chocolate mousse and chocolate bark decoration.',
      price: 39.99,
      emoji: '🪵',
      serves: '8-10'
    },
    {
      id: 8,
      name: 'Vanilla Bean Angel Cake',
      category: 'vanilla',
      description: 'Light and airy vanilla angel cake with mascarpone frosting and fresh berries.',
      price: 38.99,
      emoji: '👼',
      serves: '8-10'
    },
    {
      id: 9,
      name: 'Cinnamon Apple Holiday Cake',
      category: 'fruit',
      description: 'Spiced apple cake with cinnamon cream cheese frosting and caramelized apple topping.',
      price: 43.99,
      emoji: '🍎',
      serves: '10-12'
    },
    {
      id: 10,
      name: 'Cranberry Orange Cake',
      category: 'fruit',
      description: 'Zesty orange cake with cranberry compote filling and orange buttercream frosting.',
      price: 42.99,
      emoji: '🍊',
      serves: '10-12'
    },
    {
      id: 11,
      name: 'Triple Chocolate Decadence',
      category: 'chocolate',
      description: 'Three layers of dark, milk, and white chocolate with chocolate ganache coating.',
      price: 49.99,
      emoji: '🍰',
      serves: '12-15'
    },
    {
      id: 12,
      name: 'Winter Wonderland Cake',
      category: 'vanilla',
      description: 'Vanilla cake with blue-tinted buttercream, silver dragées, and edible glitter for a magical winter effect.',
      price: 47.99,
      emoji: '✨',
      serves: '12-15'
    }
  ];

  const filteredCakes = filter === 'all' 
    ? cakes 
    : cakes.filter(cake => cake.category === filter);

  return (
    <>
      <SEO 
        title="Christmas Cakes"
        description="Browse our exquisite collection of Christmas cakes. From red velvet celebration cakes to gingerbread layers, find the perfect festive cake for your holiday gatherings."
        keywords="christmas cakes, holiday cakes, festive cakes, custom cakes, red velvet cake, gingerbread cake, chocolate christmas cake"
      />

      <div className="cakes-page">
        <div className="page-header">
          <div className="container">
            <h1 className="page-title">🎂 Our Christmas Cakes 🎄</h1>
            <p className="page-subtitle">Handcrafted with love for your festive celebrations</p>
          </div>
        </div>

        <div className="container">
          <div className="filter-section">
            <h3>Filter by Category:</h3>
            <div className="filter-buttons">
              <button 
                className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
                onClick={() => setFilter('all')}
              >
                All Cakes
              </button>
              <button 
                className={`filter-btn ${filter === 'christmas' ? 'active' : ''}`}
                onClick={() => setFilter('christmas')}
              >
                🎄 Christmas Special
              </button>
              <button 
                className={`filter-btn ${filter === 'chocolate' ? 'active' : ''}`}
                onClick={() => setFilter('chocolate')}
              >
                🍫 Chocolate
              </button>
              <button 
                className={`filter-btn ${filter === 'vanilla' ? 'active' : ''}`}
                onClick={() => setFilter('vanilla')}
              >
                ❄️ Vanilla
              </button>
              <button 
                className={`filter-btn ${filter === 'fruit' ? 'active' : ''}`}
                onClick={() => setFilter('fruit')}
              >
                🍎 Fruit
              </button>
            </div>
          </div>

          <div className="products-grid">
            {filteredCakes.map(cake => (
              <div key={cake.id} className="card product-item fade-in-up">
                <div className="product-badge">Fresh Today</div>
                <div className="product-emoji-wrapper">
                  <div className="product-emoji">{cake.emoji}</div>
                </div>
                <h3>{cake.name}</h3>
                <p className="product-description">{cake.description}</p>
                <div className="product-details">
                  <div className="detail-item">
                    <span className="detail-icon">🍽️</span>
                    <span className="serves">Serves: {cake.serves}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-icon">✨</span>
                    <span className="quality">Premium Quality</span>
                  </div>
                </div>
                <div className="product-footer">
                  <span className="price">${cake.price}</span>
                  <button className="btn btn-primary">Order Now</button>
                </div>
              </div>
            ))}
          </div>

          {filteredCakes.length === 0 && (
            <div className="no-results">
              <p>No cakes found in this category.</p>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default Cakes;

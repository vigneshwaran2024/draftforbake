import React from 'react';
import './Gallery.css';

const Gallery = () => {
  const galleryItems = [
    { id: 1, emoji: '🎂', color: '#FFD4D4', label: 'Red Velvet' },
    { id: 2, emoji: '🥐', color: '#FFE4C4', label: 'Croissants' },
    { id: 3, emoji: '🍰', color: '#E6F7FF', label: 'Cheesecake' },
    { id: 4, emoji: '🎄', color: '#C8E6C9', label: 'Christmas Special' },
    { id: 5, emoji: '🍫', color: '#D7CCC8', label: 'Chocolate' },
    { id: 6, emoji: '🎅', color: '#FFCDD2', label: 'Santa Treats' }
  ];

  return (
    <section className="gallery-section">
      <div className="container">
        <div className="gallery-header">
          <span className="gallery-label">FOLLOW US ON INSTAGRAM</span>
          <h2 className="gallery-title">Share Your Sweet Moments</h2>
          <p className="gallery-subtitle">Tag us @christmasbakery to be featured!</p>
        </div>
        <div className="gallery-grid">
          {galleryItems.map(item => (
            <div key={item.id} className="gallery-item" style={{ background: item.color }}>
              <div className="gallery-emoji">{item.emoji}</div>
              <div className="gallery-overlay">
                <span className="gallery-label-text">{item.label}</span>
                <div className="gallery-icons">
                  <span>❤️ 234</span>
                  <span>💬 45</span>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="gallery-cta">
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="btn btn-primary">
            Follow Us on Instagram 📸
          </a>
        </div>
      </div>
    </section>
  );
};

export default Gallery;

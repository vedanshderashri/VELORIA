import { useEffect, useRef } from 'react';
import './Categories.css';

const categories = [
  { name: 'Brown Suite', price: '$95.00', tag: 'SALE', image: '/images/product-suit1.png' },
  { name: 'Formal Shirt', price: '$99.00', tag: 'NEW', image: '/images/product-shirt.png' },
  { name: 'Choco Suite', price: '$75.00', tag: null, image: '/images/product-choco-suit.png' },
  { name: 'Green Suite', price: '$141.00', tag: 'SALE', image: '/images/product-green-suit.png' },
  { name: 'Formal Suite', price: '$240.00', tag: 'NEW', image: '/images/mens-collection.png' },
  { name: 'Casual Shirt', price: '$65.00', tag: null, image: '/images/product-casual.png' },
];

const Categories = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
          }
        });
      },
      { threshold: 0.05 }
    );

    const elements = sectionRef.current?.querySelectorAll('.fade-up');
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section className="categories" id="categories" ref={sectionRef}>
      <div className="categories-container">
        <div className="categories-header fade-up">
          <span className="section-tag">SHOP NOW</span>
          <h2 className="categories-title">EXPLORE OUR CATEGORY</h2>
          <div className="title-line"></div>
        </div>

        <div className="categories-grid">
          {categories.map((item, index) => (
            <div
              className="category-card fade-up"
              key={index}
              style={{ transitionDelay: `${0.1 * index}s` }}
            >
              <div className="card-image-wrapper">
                <img src={item.image} alt={item.name} />
                <div className="card-actions">
                  <button className="card-action-btn" aria-label="Wishlist">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                    </svg>
                  </button>
                  <button className="card-action-btn" aria-label="Quick View">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                  </button>
                </div>
                {item.tag && <span className="card-tag">{item.tag}</span>}
              </div>
              <div className="card-info">
                <h3 className="card-name">{item.name}</h3>
                <span className="card-price">{item.price}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;

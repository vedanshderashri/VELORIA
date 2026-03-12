import { useEffect, useRef } from 'react';
import './Featured.css';

const featuredProducts = [
  {
    name: 'Khaki Jacket',
    price: '$185.00',
    image: '/images/featured-jacket.png',
    size: 'large',
  },
  {
    name: 'Green Jacket',
    price: '$100.00',
    image: '/images/featured-green-jacket.png',
    size: 'small',
  },
  {
    name: 'Thermal Pull',
    price: '$79.00',
    image: '/images/featured-thermal.png',
    size: 'small',
  },
];

const Featured = () => {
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
      { threshold: 0.1 }
    );

    const elements = sectionRef.current?.querySelectorAll('.fade-up');
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section className="featured" id="products" ref={sectionRef}>
      <div className="featured-container">
        <div className="featured-header fade-up">
          <div className="featured-header-line"></div>
          <h2 className="featured-title">OUR FEATURED PRODUCTS</h2>
          <div className="featured-header-line"></div>
        </div>

        <div className="featured-grid">
          <div className="featured-item large fade-up">
            <div className="featured-image">
              <img src={featuredProducts[0].image} alt={featuredProducts[0].name} />
              <div className="featured-overlay">
                <button className="featured-shop-btn">Shop Now</button>
              </div>
            </div>
            <div className="featured-info">
              <h3>{featuredProducts[0].name}</h3>
              <span className="featured-price">{featuredProducts[0].price}</span>
            </div>
          </div>

          <div className="featured-column">
            {featuredProducts.slice(1).map((product, index) => (
              <div className="featured-item small fade-up" key={index} style={{ transitionDelay: `${0.2 + index * 0.15}s` }}>
                <div className="featured-image">
                  <img src={product.image} alt={product.name} />
                  <div className="featured-overlay">
                    <button className="featured-shop-btn">Shop Now</button>
                  </div>
                </div>
                <div className="featured-info">
                  <h3>{product.name}</h3>
                  <span className="featured-price">{product.price}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Featured;

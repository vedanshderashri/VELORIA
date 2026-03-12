import { useEffect, useRef } from 'react';
import './Hero.css';

const Hero = () => {
  const heroRef = useRef(null);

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

    const elements = heroRef.current?.querySelectorAll('.fade-up');
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section className="hero" id="home" ref={heroRef}>
      <div className="hero-bg">
        <div className="hero-title-bg">
          <span className="hero-letter">V</span>
          <span className="hero-letter">E</span>
          <span className="hero-letter">L</span>
          <span className="hero-letter-img">
            <img src="/images/girls-collection.png" alt="Fashion" />
          </span>
          <span className="hero-letter">R</span>
          <span className="hero-letter">I</span>
          <span className="hero-letter">A</span>
        </div>
      </div>

      <div className="hero-content">
        <div className="hero-left fade-up">
          <div className="hero-model-image">
            <img src="/images/hero-model.png" alt="Fashion Model" />
          </div>
          <div className="hero-stat">
            <div className="stat-number">12k</div>
            <div className="stat-label">Happy Customers</div>
          </div>
        </div>

        <div className="hero-center fade-up">
          <p className="hero-tagline">
            Discover luxury fashion that defines your style.
            <br />Curated collections for every occasion.
          </p>
          <button className="hero-cta">
            Shop Now
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        <div className="hero-right fade-up">
          <div className="collection-cards">
            <div className="collection-card">
              <img src="/images/mens-collection.png" alt="Men's Collection" />
              <div className="card-overlay">
                <span className="card-label">Men's<br />Collection</span>
              </div>
            </div>
            <div className="collection-card">
              <img src="/images/girls-collection.png" alt="Girls Collection" />
              <div className="card-overlay">
                <span className="card-label">Girls<br />Collection</span>
              </div>
            </div>
            <div className="collection-card">
              <img src="/images/kids-collection.png" alt="Kids Collection" />
              <div className="card-overlay">
                <span className="card-label">Kids<br />Collection</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

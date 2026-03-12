import { useState, useEffect, useRef } from 'react';
import './Testimonials.css';

const testimonials = [
  {
    id: 1,
    text: '"Veloria has completely transformed my wardrobe. The quality of their fabrics and the attention to detail in every piece is absolutely remarkable. I receive compliments everywhere I go."',
    name: 'Sarah Mitchell',
    role: 'Fashion Blogger',
    avatar: '/images/testimonial-avatar1.png',
    rating: 5,
  },
  {
    id: 2,
    text: '"I\'ve been shopping with Veloria for over a year now and the consistency in quality is unmatched. Their customer service is exceptional and delivery is always on time."',
    name: 'James Rodriguez',
    role: 'Creative Director',
    avatar: '/images/hero-model.png',
    rating: 5,
  },
  {
    id: 3,
    text: '"The curated collections make it so easy to find the perfect outfit. Whether it\'s casual Friday or a formal event, Veloria has me covered with style and elegance."',
    name: 'Emily Chen',
    role: 'Entrepreneur',
    avatar: '/images/girls-collection.png',
    rating: 5,
  },
];

const Testimonials = () => {
  const [active, setActive] = useState(0);
  const sectionRef = useRef(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setActive((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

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
    <section className="testimonials" ref={sectionRef}>
      <div className="testimonials-container">
        <div className="testimonials-header fade-up">
          <span className="section-tag">REVIEWS</span>
          <h2 className="testimonials-title">WHAT OUR CUSTOMERS SAY</h2>
          <div className="title-line"></div>
        </div>

        <div className="testimonials-slider fade-up">
          <div className="testimonial-card">
            <div className="testimonial-stars">
              {[...Array(testimonials[active].rating)].map((_, i) => (
                <svg key={i} width="18" height="18" viewBox="0 0 24 24" fill="#8B9A46" stroke="none">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                </svg>
              ))}
            </div>
            <p className="testimonial-text">{testimonials[active].text}</p>
            <div className="testimonial-author">
              <div className="author-avatar">
                <img src={testimonials[active].avatar} alt={testimonials[active].name} />
              </div>
              <div className="author-info">
                <h4 className="author-name">{testimonials[active].name}</h4>
                <span className="author-role">{testimonials[active].role}</span>
              </div>
            </div>
          </div>

          <div className="testimonial-dots">
            {testimonials.map((_, index) => (
              <button
                key={index}
                className={`dot ${index === active ? 'active' : ''}`}
                onClick={() => setActive(index)}
                aria-label={`Testimonial ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;

import { useEffect, useRef } from 'react';
import './Crafted.css';

const Crafted = () => {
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

  const steps = [
    { number: '01', title: 'DESIGNING', desc: 'Our expert designers create each piece with passion and attention to every detail.' },
    { number: '02', title: 'RAW MATERIAL SELECTION', desc: 'We source only the finest materials from trusted suppliers worldwide.' },
    { number: '03', title: 'FABRIC PRODUCTION', desc: 'State-of-the-art manufacturing ensures quality in every stitch.' },
  ];

  return (
    <section className="crafted" id="about" ref={sectionRef}>
      <div className="crafted-container">
        <div className="crafted-left fade-up">
          <span className="section-tag">OUR PROCESS</span>
          <h2 className="crafted-title">
            CRAFTED WITH CARE FROM<br />
            <span className="crafted-accent">START TO FINISH.</span>
          </h2>
          <p className="crafted-desc">
            Veloria fashion house brings you meticulously crafted garments that blend traditional craftsmanship 
            with contemporary design. Each piece tells a story of dedication and artistry.
          </p>

          <div className="crafted-steps">
            {steps.map((step, index) => (
              <div className="crafted-step fade-up" key={index} style={{ transitionDelay: `${0.2 + index * 0.15}s` }}>
                <div className="step-number">{step.number}</div>
                <div className="step-info">
                  <h4 className="step-title">{step.title}</h4>
                  <p className="step-desc">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <button className="crafted-btn">
            Discover Our Process
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        <div className="crafted-right fade-up">
          <div className="crafted-image">
            <img src="/images/crafted-section.png" alt="Craftsmanship" />
            <div className="crafted-image-overlay"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Crafted;

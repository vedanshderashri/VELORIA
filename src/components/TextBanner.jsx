import { useEffect, useRef } from 'react';
import './TextBanner.css';

const TextBanner = () => {
  const bannerRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
          }
        });
      },
      { threshold: 0.2 }
    );

    const el = bannerRef.current;
    if (el) observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="text-banner" ref={bannerRef}>
      <div className="text-banner-content fade-up">
        <h2 className="banner-heading">
          ELEVATE YOUR FASHION GAME{' '}
          <span className="accent-badge green">NEW</span>{' '}
          WITH OUR EXPERTLY{' '}
          <span className="accent-badge dark">★</span>{' '}
          CURATED COLLECTION OF HIGH-END PIECES{' '}
          <span className="accent-badge olive">HOT</span>{' '}
          DISCOVER THE PERFECT OUTFIT FOR ANY OCCASION,
          FROM CASUAL{' '}
          <span className="accent-badge lime">✦</span>{' '}
          TO FORMAL.
        </h2>
      </div>
    </section>
  );
};

export default TextBanner;

import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer" id="contact">
      <div className="footer-container">
        <div className="footer-top">
          <div className="footer-brand">
            <h3 className="footer-logo">VELORIA</h3>
            <p className="footer-tagline">
              Elevating fashion, one piece at a time. Discover curated collections 
              that blend luxury with everyday style.
            </p>
            <div className="footer-socials">
              <a href="#" className="social-link" aria-label="Instagram">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
                </svg>
              </a>
              <a href="#" className="social-link" aria-label="Twitter">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"/>
                </svg>
              </a>
              <a href="#" className="social-link" aria-label="Facebook">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
                </svg>
              </a>
            </div>
          </div>

          <div className="footer-links-group">
            <h4 className="footer-links-title">MENU</h4>
            <ul className="footer-link-list">
              <li><a href="#home">Home</a></li>
              <li><a href="#categories">Shop</a></li>
              <li><a href="#about">About</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>

          <div className="footer-links-group">
            <h4 className="footer-links-title">CATALOGUE</h4>
            <ul className="footer-link-list">
              <li><a href="#">Men&apos;s Wear</a></li>
              <li><a href="#">Women&apos;s Wear</a></li>
              <li><a href="#">Kid&apos;s Wear</a></li>
              <li><a href="#">Accessories</a></li>
            </ul>
          </div>

          <div className="footer-links-group">
            <h4 className="footer-links-title">ABOUT</h4>
            <ul className="footer-link-list">
              <li><a href="#">Our Story</a></li>
              <li><a href="#">Careers</a></li>
              <li><a href="#">Press</a></li>
              <li><a href="#">Sustainability</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-watermark">
          <span>V</span><span>E</span><span>L</span><span>O</span><span>R</span><span>I</span><span>A</span>
        </div>

        <div className="footer-bottom">
          <p>&copy; 2026 Veloria. All rights reserved.</p>
          <div className="footer-bottom-links">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer>
      <div className="brand">
        ÉLARA BY ALIZAY AYYUB
        <span className="brand-sub">ROYAL DIAMOND HOUSE</span>
      </div>
      <div className="footer-links my-4">
        <a href="https://www.instagram.com/" target="_blank" rel="noreferrer">INSTAGRAM</a>
        <Link to="/collection">COLLECTIONS</Link>
        <Link to="/">OUR STORY</Link>
        <Link to="/appointment">CONTACT</Link>
      </div>
      <p className="mb-0">© 2026 ÉLARA BY ALIZAY AYYUB ROYAL DIAMOND HOUSE • CRAFTED FOR ROYALTY</p>
    </footer>
  );
}

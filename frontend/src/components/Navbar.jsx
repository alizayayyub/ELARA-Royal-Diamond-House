import { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar navbar-expand-lg luxury-navbar sticky-top">
      <div className="container-fluid px-3 px-lg-5">
        <Link className="navbar-brand" to="/">
          <div className="brand">
            ÉLARA BY ALIZAY AYYUB
            <span className="brand-sub">ROYAL DIAMOND HOUSE</span>
          </div>
        </Link>

        <button className="navbar-toggler" type="button" onClick={() => setMenuOpen(!menuOpen)} aria-controls="navMenu" aria-expanded={menuOpen} aria-label="Toggle navigation">
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className={`collapse navbar-collapse ${menuOpen ? 'show' : ''}`} id="navMenu">
          <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-2">
            <li className="nav-item"><NavLink className="nav-link px-3" to="/" onClick={() => setMenuOpen(false)}>HOME</NavLink></li>
            <li className="nav-item"><NavLink className="nav-link px-3" to="/collection" onClick={() => setMenuOpen(false)}>COLLECTION</NavLink></li>
            <li className="nav-item"><a className="nav-link px-3" href="/#royal" onClick={() => setMenuOpen(false)}>ROYAL</a></li>
            <li className="nav-item"><a className="nav-link px-3" href="/#quality" onClick={() => setMenuOpen(false)}>DIAMONDS</a></li>
            <li className="nav-item"><a className="nav-link px-3" href="/#story" onClick={() => setMenuOpen(false)}>STORY</a></li>
            <li className="nav-item"><NavLink className="nav-link px-3" to="/orders" onClick={() => setMenuOpen(false)}>STORE REQUESTS</NavLink></li>
            <li className="nav-item mt-2 mt-lg-0 ms-lg-2"><Link className="royal-btn" to="/appointment" onClick={() => setMenuOpen(false)}>PRIVATE APPOINTMENT</Link></li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

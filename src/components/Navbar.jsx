import { useState } from 'react';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav>
      <a href="#" className="nav-logo">Elementum</a>
      <ul 
        className="nav-links" 
        style={menuOpen ? {
          display: 'flex',
          flexDirection: 'column',
          position: 'absolute',
          top: '64px',
          left: '0',
          right: '0',
          background: '#fff',
          padding: '20px 30px',
          borderBottom: '2px solid #111',
          zIndex: 99
        } : {}}
      >
        <li><a href="#">Home</a></li>
        <li><a href="#">Studio</a></li>
        <li><a href="#">Services</a></li>
        <li><a href="#">Contact</a></li>
        <li><a href="#">FAQs</a></li>
      </ul>
      <div className="hamburger mobile-menu-btn" onClick={() => setMenuOpen(!menuOpen)}>
        <span></span><span></span><span></span>
      </div>
      <div className="hamburger" aria-hidden="true" style={{display: 'flex'}}>
        <span></span><span></span>
      </div>
    </nav>
  );
}

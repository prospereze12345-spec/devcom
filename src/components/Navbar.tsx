import { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Logo } from './Logo';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 60);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  return (
    <>
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="container nav-container">
          <Link to="/" className="nav-logo">
            <Logo />
          </Link>
          
          <div className="nav-links">
            <NavLink to="/" end className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>Home</NavLink>
            <NavLink to="/about" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>About</NavLink>
            <NavLink to="/services" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>Services</NavLink>
            <NavLink to="/portfolio" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>Portfolio</NavLink>
            <NavLink to="/contact" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>Contact</NavLink>
          </div>
          
          <div 
            className="mobile-menu-btn" 
            onClick={() => setMobileOpen(true)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => { if(e.key === 'Enter') setMobileOpen(true); }}
            aria-label="Open menu"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="3" y1="12" x2="21" y2="12"></line>
              <line x1="3" y1="6" x2="21" y2="6"></line>
              <line x1="3" y1="18" x2="21" y2="18"></line>
            </svg>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div className={`mobile-menu ${mobileOpen ? 'open' : ''}`}>
        <div className="mobile-menu-header">
          <div 
            onClick={() => setMobileOpen(false)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => { if(e.key === 'Enter') setMobileOpen(false); }}
            aria-label="Close menu"
            style={{ cursor: 'pointer' }}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </div>
        </div>
        <div className="mobile-nav-links">
          <NavLink to="/" end className="mobile-nav-link" style={({isActive}) => isActive ? {color: 'var(--accent)'} : {}}>Home</NavLink>
          <NavLink to="/about" className="mobile-nav-link" style={({isActive}) => isActive ? {color: 'var(--accent)'} : {}}>About</NavLink>
          <NavLink to="/services" className="mobile-nav-link" style={({isActive}) => isActive ? {color: 'var(--accent)'} : {}}>Services</NavLink>
          <NavLink to="/portfolio" className="mobile-nav-link" style={({isActive}) => isActive ? {color: 'var(--accent)'} : {}}>Portfolio</NavLink>
          <NavLink to="/contact" className="mobile-nav-link" style={({isActive}) => isActive ? {color: 'var(--accent)'} : {}}>Contact</NavLink>
        </div>
      </div>
    </>
  );
}

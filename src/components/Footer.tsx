import { Link } from 'react-router-dom';
import { Logo } from './Logo';

export function Footer() {
  return (
    <footer style={{ borderTop: '1px solid var(--border)', padding: '60px 0 30px', marginTop: '60px', backgroundColor: 'var(--bg-secondary)' }}>
      <div className="container grid-3" style={{ marginBottom: '40px' }}>
        <div>
          <Link to="/" style={{ display: 'inline-block', marginBottom: '20px' }}>
            <Logo />
          </Link>
          <p>Professional media solutions to help your business reach farther, look better, and grow faster.</p>
        </div>
        <div>
          <h3 style={{ marginBottom: '20px' }}>Quick Links</h3>
          <ul style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <li><Link to="/" className="nav-link" style={{ fontSize: '1rem' }}>Home</Link></li>
            <li><Link to="/about" className="nav-link" style={{ fontSize: '1rem' }}>About Us</Link></li>
            <li><Link to="/services" className="nav-link" style={{ fontSize: '1rem' }}>Services</Link></li>
            <li><Link to="/portfolio" className="nav-link" style={{ fontSize: '1rem' }}>Portfolio</Link></li>
            <li><Link to="/contact" className="nav-link" style={{ fontSize: '1rem' }}>Contact</Link></li>
          </ul>
        </div>
        <div>
          <h3 style={{ marginBottom: '20px' }}>Contact Us</h3>
          <ul style={{ display: 'flex', flexDirection: 'column', gap: '10px', color: 'var(--text-secondary)' }}>
            <li>Phone: +265 989 989 706</li>
            <li>Email: hello@mdcmmedia.com</li>
            <li>WhatsApp: +265 989 989 706</li>
          </ul>
        </div>
      </div>
      <div className="container" style={{ textAlign: 'center', color: 'var(--text-tertiary)', fontSize: '0.9rem', paddingTop: '30px', borderTop: '1px solid var(--border)' }}>
        <p>&copy; {new Date().getFullYear()} MDCM MATTHEW DEVCOM MEDIA. All rights reserved.</p>
      </div>
    </footer>
  );
}

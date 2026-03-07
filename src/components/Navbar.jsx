import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import logo from '../assets/Logo.png';
import './Navbar.css';
import Products from './../pages/Product';
import Policies from '../pages/Policies';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu when route changes
  useEffect(() => { setIsMobileMenuOpen(false);
  }, [location]);

  return (
    <nav className={`navbar ${isScrolled || location.pathname !== '/' ? 'scrolled' : ''} ${location.pathname !== '/' ? 'inner-page-nav' : ''}`}>
            <h4 id='tec'>TECTRON ELECTRONC APPLIANCES CO.,W.L.L</h4>

      <div className="container navbar-container">
        
        <div className="logo-container">
          <Link to="/">
            <img src={logo} alt="Tectron Logo" className="logo-img" />
          </Link>
        </div>

        <div className={`nav-links ${isMobileMenuOpen ? 'active' : ''}`}>
          <Link to="/" className={location.pathname === '/' ? 'active-link' : ''}>Home</Link>
          <Link to="/about" className={location.pathname === '/about' ? 'active-link' : ''}>About Us</Link>
          <Link to="/services" className={location.pathname === '/services' ? 'active-link' : ''}>Services</Link>
          <Link to="/products" className={location.pathname === '/products' ? 'active-link' : ''}>Products</Link>
              <Link to="/policies" className={location.pathname === '/policies' ? 'active-link' : ''}>Policies</Link>
          <Link to="/contact" className={location.pathname === '/contact' ? 'active-link' : ''}>Contacts</Link>
        </div>

        <div className="nav-actions">
          <Link to="/contact" className="btn btn-primary">Get a Quote</Link>
          <button className="mobile-toggle" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

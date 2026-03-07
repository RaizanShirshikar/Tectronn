
import React from 'react';
import './Footer.css';
import logo from '../assets/logo.png';
import { Facebook, Twitter, Linkedin, Youtube } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="footer-section">
            <div className="container footer-container">

                <div className="footer-col branding-col">
                    <img src={logo} alt="Tectron" className="footer-logo" />
                    <p className="footer-tagline">
                        Leading manufacturer of high-performance industrial machinery. Maximizing productivity worldwide.
                    </p>
                    <div className="social-icons">
                        <a href="#"><Facebook size={20} /></a>
                        <a href="#"><Twitter size={20} /></a>
                        <a href="#"><Linkedin size={20} /></a>
                        <a href="#"><Youtube size={20} /></a>
                    </div>
                </div>

                <div className="footer-col">
                    <h4 className="footer-heading">Company</h4>
                    <ul className="footer-links">
                        <li><a href="/">Home</a></li>
                        <li><a href="/about">About Us</a></li>
                        <li><a href="/services">Services</a></li>
                        <li><a href="/products">Products</a></li>
                        <li><a href="/policies">Policies</a></li>
                    </ul>
                </div>

                

                <div className="footer-col contact-col">
                    <h4 className="footer-heading">Contact Us</h4>
                    <p>
Old Shuwaikh Industrial Area
Block 1, Street 6, Plot 24
Shuwaikh, Kuwait</p>
                    <p>+965 24830775 / 24814623 / 24847750 / 24839791</p>
                    <p>tecadmin@tectron.com.kw </p>

                    <div className="newsletter">
                        <input type="email" placeholder="Your Email" />
                        <button className="btn btn-primary btn-sm">Subscribe</button>
                    </div>
                </div>
            </div>

            <div className="container footer-bottom">
                <p>&copy;  2026 TECTRON ELECTRONIC APPLIANCES Co., W.L.L.</p>
            </div>
        </footer>
    );
};

export default Footer;

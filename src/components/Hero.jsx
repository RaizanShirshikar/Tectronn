
import React from 'react';
import './Hero.css';
import heroImage from '../assets/images/hero.png';
import { ArrowRight, TextAlignCenter } from 'lucide-react';

const Hero = () => {
    return (
        <section className="hero-section" id="home">
            <div className="container hero-container">
                <div className="hero-content">
                    <h1 className="hero-title">
                        <span className="text-navy">AUTHORIZED DISTRIBUTORS & </span> <br />
                        <span className="text-blue">PROFESSIONAL TECHNICAL SERVICE </span> <br />
                        <span className="text-navy"> CONTRACTORS SINCE 1978</span>
                    </h1>
                    <p className="hero-subtitle">
                        	
TECTRON ELECTRONIC APPLIANCES Co., W.L.L. is a Kuwait-based business-to-business company specializing in the supply, installation, and technical support of laboratory, analytical, medical, and industrial equipment for government, institutional, and industrial clients.
                    </p>
                    <div className="hero-buttons">
                        <button className="btn btn-primary">
                            Learn More <ArrowRight size={20} />
                        </button>
                        <button className="btn btn-secondary">
                            Contact Us
                        </button>
                    </div>
                </div>
                <div className="hero-image-wrapper">
                    <img src={heroImage} alt="Industrial Machinery" className="hero-image" />
                    <div className="decorative-dots"></div>
                    <h1 style={{ textAlign: 'center' }}>Head Office</h1>
                </div>
            </div>
        </section>
    );
};

export default Hero;

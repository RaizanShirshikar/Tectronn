
import React from 'react';
import { Play } from 'lucide-react';
import robotImg from '../assets/images/capabilities.png';
import './Capabilities.css';

const Capabilities = () => {
    return (
        <section className="capabilities-section section-padding" id="capabilities">
            <div className="container capabilities-container">
                <div className="capabilities-image-wrapper">
                    <img src={robotImg} alt="Industrial Automation" className="capabilities-image" />
                    <div className="play-button-overlay">
                        <button className="play-btn">
                            <Play size={32} fill="currentColor" />
                        </button>
                    </div>
                    <div className="image-blue-glow"></div>
                </div>

                <div className="capabilities-content">
                    <h2 className="section-title text-navy">Our Capabilities</h2>
                    <p className="capabilities-desc">
                        We leverage cutting-edge robotics and automation technology to optimize manufacturing processes.
                        From precision assembly to heavy lifting, our solutions are designed for efficiency and safety.
                    </p>

                    <ul className="capabilities-list">
                        <li>Advanced Robotic Integration</li>
                        <li>Custom Automation Solutions</li>
                        <li>24/7 Monitoring & Support</li>
                    </ul>

                    <button className="btn btn-primary mt-8">
                        Learn More
                    </button>
                </div>
            </div>
        </section>
    );
};

export default Capabilities;

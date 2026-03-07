import React from 'react';
import { ArrowRight, Phone } from 'lucide-react';
import './Corporate.css';

const CTASection = () => {
    return (
        <section className="cta-section">
            <div className="container">
                <h2 className="section-title text-white mb-2">CALL TO ACTION</h2>
                <h3 className="cta-subtitle">Trusted Local Partner</h3>

                <p className="cta-desc">
                    Partner with a trusted Kuwaiti solution provider offering professional supply,
                    technical service, and long-term support.
                </p>

                <div className="flex justify-center gap-4 flex-wrap">
                    <a href="#contact" className="btn bg-white text-navy hover:bg-gray-100 border-none">
                        Contact Us <ArrowRight size={20} />
                    </a>
                    <a href="#support" className="btn btn-secondary border-white text-white hover:bg-white hover:text-navy">
                        Request Technical Support <Phone size={20} />
                    </a>
                </div>
            </div>
        </section>
    );
};

export default CTASection;

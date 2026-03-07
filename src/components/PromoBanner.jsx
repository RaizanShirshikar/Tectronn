
import React from 'react';
import { ArrowRight } from 'lucide-react';
import './PromoBanner.css';

const PromoBanner = () => {
    return (
        <section className="promo-banner">
            <div className="container promo-container">
                <h2 className="promo-title">Up to 40% Off Our Most Popular Machines!</h2>
                <button className="btn btn-outline-white">
                    Our Launch Deals <ArrowRight size={20} />
                </button>
            </div>
        </section>
    );
};

export default PromoBanner;

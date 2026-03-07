
import React from 'react';
import './Production.css';
import prodImg1 from '../assets/images/production1.png';
import prodImg2 from '../assets/images/production2.png';
import { Settings, Truck, Box, Hammer, Wrench, Factory } from 'lucide-react';

const productionItems = [
    { id: 1, title: 'Assembly', image: prodImg1, icon: <Settings /> },
    { id: 2, title: 'Food Plants', image: prodImg2, icon: <Box /> }, // Using replacement image
    { id: 3, title: 'Metal Plant', image: prodImg2, icon: <Hammer /> },
    { id: 4, title: 'Paper Plant', image: prodImg1, icon: <Factory /> }, // reusing
    { id: 5, title: 'Structural Girders', image: prodImg2, icon: <Wrench /> }, // reusing
    { id: 6, title: 'Metal Strip', image: prodImg1, icon: <Truck /> }, // reusing
];

const Production = () => {
    return (
        <section className="production-section section-padding" id="production">
            <div className="container">
                <div className="text-center mb-12">
                    <h2 className="section-title">Our Production</h2>
                    <p className="section-subtitle">Comprehensive manufacturing solutions for diverse industries.</p>
                </div>

                <div className="production-grid">
                    {productionItems.map((item) => (
                        <div key={item.id} className="production-card">
                            <img src={item.image} alt={item.title} className="production-bg" />
                            <div className="production-overlay">
                                <div className="production-icon">{item.icon}</div>
                                <h3 className="production-title">{item.title}</h3>
                                <a href="#discover" className="production-link">Discover More</a>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="text-center mt-12">
                    <button className="btn btn-primary">Discover More</button>
                </div>
            </div>
        </section>
    );
};

export default Production;

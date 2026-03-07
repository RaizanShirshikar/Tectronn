
import React from 'react';
import './Clients.css';
import { Layers, Shield, Anchor, Wind, Battery } from 'lucide-react';

const Clients = () => {
    return (
        <section className="clients-section section-padding">
            <div className="container">
                <h3 className="clients-title text-center">Trusted by Industry Leaders</h3>
                <div className="clients-grid">
                    <div className="client-logo"><Layers size={40} /> <span>Chelsea Leather</span></div>
                    <div className="client-logo"><Shield size={40} /> <span>Tomec Steel</span></div>
                    <div className="client-logo"><Anchor size={40} /> <span>Marine Parts</span></div>
                    <div className="client-logo"><Wind size={40} /> <span>Aero Dynamics</span></div>
                    <div className="client-logo"><Battery size={40} /> <span>Power Gen</span></div>
                </div>
            </div>
        </section>
    );
};

export default Clients;

import React from 'react';
import {
    FlaskConical,
    BarChart3,
    Stethoscope,
    Factory,
    Leaf,
    Wrench,
    ArrowRight
} from 'lucide-react';
import './Industries.css';

const industriesData = [
    {
        id: 1,
        title: 'Laboratory & Scientific Equipment',
        icon: <FlaskConical size={48} />,
        description: 'State-of-the-art laboratory instruments for precise scientific research and experimentation.',
        link: '#laboratory'
    },
    {
        id: 2,
        title: 'Analytical & Measurement Systems',
        icon: <BarChart3 size={48} />,
        description: 'High-precision measurement tools ensuring accuracy and reliability in data analysis.',
        link: '#analytical'
    },
    {
        id: 3,
        title: 'Medical & Diagnostic Technologies',
        icon: <Stethoscope size={48} />,
        description: 'Advanced diagnostic equipment supporting the healthcare industry with reliable technology.',
        link: '#medical'
    },
    {
        id: 4,
        title: 'Industrial & Process Solutions',
        icon: <Factory size={48} />,
        description: 'Robust industrial machinery designed to optimize manufacturing and processing workflows.',
        link: '#industrial'
    },
    {
        id: 5,
        title: 'Environmental & Specialized Applications',
        icon: <Leaf size={48} />,
        description: 'Sustainable solutions for environmental monitoring and specialized industrial applications.',
        link: '#environmental'
    },
    {
        id: 6,
        title: 'Technical Service, Maintenance & After-Sales Support',
        icon: <Wrench size={48} />,
        description: 'Comprehensive support services including maintenance, repair, and dedicated after-sales assistance.',
        link: '#support'
    }
];

const Industries = () => {
    return (
        <section className="industries-section section-padding" id="services">
            <div className="container">
                <div className="text-center mb-12">
                    <h2 className="section-title">Industries We Serve</h2>
                    <p className="section-subtitle">Delivering excellence across diverse sectors.</p>
                </div>

                <div className="industries-grid">
                    {industriesData.map((item) => (
                        <div key={item.id} className="industry-card">
                            <div className="industry-icon">{item.icon}</div>
                            <h3 className="industry-title">{item.title}</h3>
                            <p className="industry-desc">{item.description}</p>
                            <a href={item.link} className="learn-more">
                                Learn More <ArrowRight size={16} />
                            </a>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Industries;

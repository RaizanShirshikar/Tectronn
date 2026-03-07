
import React from 'react';
import { MousePointerClick, Settings, Wrench } from 'lucide-react';
import './HowWeWork.css';

const steps = [
    {
        id: '01',
        title: 'Request',
        icon: <MousePointerClick size={48} />,
        description: 'Submit your requirements and get a detailed quote within 24 hours.'
    },
    {
        id: '02',
        title: 'Development',
        icon: <Settings size={48} />,
        description: 'Our engineers design and build custom machinery tailored to your needs.'
    },
    {
        id: '03',
        title: 'Installation',
        icon: <Wrench size={48} />,
        description: 'Professional onsite installation and staff training for optimal performance.'
    }
];

const HowWeWork = () => {
    return (
        <section className="work-section section-padding" id="process"style={{ paddingTop: '1px' }}>
            <div className="container">
                <h2 className="section-title text-center text-navy mb-12">How We Work</h2>

                <div className="steps-container">
                    {steps.map((step, index) => (
                        <div key={step.id} className="step-card">
                            <div className="step-number">{step.id}</div>
                            <div className="step-content">
                                <div className="step-icon">{step.icon}</div>
                                <h3 className="step-title">{step.title}</h3>
                                <p className="step-desc">{step.description}</p>
                            </div>
                            {index < steps.length - 1 && <div className="step-connector"></div>}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default HowWeWork;

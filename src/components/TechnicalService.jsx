import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import './Corporate.css';

const TechnicalService = () => {
    const services = [
        "Installation and commissioning",
        "Preventive and corrective maintenance",
        "Calibration coordination and verification support",
        "Troubleshooting and technical consultation",
        "Post-installation support and spare parts coordination"
    ];

    return (
        <section className="section-padding bg-light-gray" id="technical-service"style={{ paddingTop: '20px' }}>
            <div className="container">
                <div className="max-w-4xl mx-auto">
                    <div className="mb-10 text-center">
                        <h2 className="section-title text-navy">TECHNICAL SERVICE & <br />AFTER-SALES SUPPORT</h2>
                        <h3 className="section-subtitle text-blue mt-2">Service Capability</h3>
                    </div>

                    <p className="text-gray mb-10 text-center max-w-2xl mx-auto">
                        TECTRON Co. maintains a dedicated technical service team consisting of factory-trained
                        engineers and technicians providing support in accordance with manufacturer guidelines
                        and local regulations.
                    </p>

                    <div className="service-list grid md:grid-cols-2 gap-4">
                        {services.map((service, index) => (
                            <div key={index} className="service-item">
                                <CheckCircle2 className="text-primary-blue flex-shrink-0" size={20} />
                                <span className="text-navy font-medium">{service}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default TechnicalService;

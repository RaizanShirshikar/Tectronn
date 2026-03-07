import React from 'react';
import { Globe, Award } from 'lucide-react';
import './Corporate.css'; // Shared CSS

const Partnerships = () => {
    return (
        <section className="section-padding bg-white" id="partnerships">
            <div className="container">
                <div className="corporate-header mb-8">
                    <h2 className="section-title text-navy">INTERNATIONAL PARTNERSHIPS</h2>
                    <h3 className="section-subtitle text-blue">Authorized Representation</h3>
                </div>

                <div className="grid-2-cols items-center gap-12">
                    <div className="text-content">
                        <p className="text-gray mb-6 leading-relaxed">
                            TECTRON Co. serves as an authorized distributor and service partner for selected
                            international manufacturers, representing globally recognized brands and technologies
                            within the State of Kuwait.
                        </p>
                        <div className="feature-box p-6 bg-light-gray rounded-lg border-l-4 border-primary-blue">
                            <p className="text-navy font-medium">
                             <i>
                                   These partnerships are supported by formal authorization, factory training, and
                                continuous technical collaboration to ensure correct application, installation,
                                and lifecycle support of supplied systems.
                                </i>
                            </p>
                        </div>
                    </div>
                    <div className="icon-visual flex justify-center">
                        <Globe size={180} className="text-light-blue opacity-20" />
                        <div className="absolute">
                            <Award size={80} className="text-primary-blue" />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Partnerships;

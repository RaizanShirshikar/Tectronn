import React from 'react';
import { ShieldCheck, Users, BadgeCheck, Wrench, FileCheck, Award } from 'lucide-react';
import './Corporate.css';

const features = [
    { icon: <Globe size={32} />, text: "Established Kuwaiti company with long-term market presence" }, // Globe is undefined, importing below
    { icon: <BadgeCheck size={32} />, text: "Proven experience with government and institutional projects" },
    { icon: <Award size={32} />, text: "Authorized distributor status for leading international manufacturers" },
    { icon: <Wrench size={32} />, text: "In-house technical service and after-sales capability" },
    { icon: <ShieldCheck size={32} />, text: "ISO-certified quality management system" },
    { icon: <FileCheck size={32} />, text: "Strong focus on compliance, reliability, and professional conduct" }
];

// Re-importing Globe correctly inside or outside
// I'll create the component properly
import { Globe } from 'lucide-react';

const WhyTectron = () => {
    return (
        <section className="section-padding bg-white" id="why-tectron" style={{ paddingTop: '20px' }}>
            <div className="container">
                <h2 className="section-title text-center text-navy mb-12">WHY TECTRON Co.</h2>

                <div className="why-grid">
                    {features.map((feature, index) => (
                        <div key={index} className="why-card flex items-start gap-4">
                            <div className="text-primary-blue mt-1 flex-shrink-0">{feature.icon}</div>
                            <p className="text-navy font-medium leading-normal">{feature.text}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default WhyTectron;

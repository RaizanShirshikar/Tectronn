import React from 'react';

const About = () => {
    return (
        <>
            <section className="section-padding" style={{ paddingTop: '120px' }}>
                <div className="container">
                    <div className="max-w-4xl mx-auto text-center">
                        <h1 className="text-3xl font-bold text-blue mb-12">About Us</h1>
                        <p className="text-gray leading-relaxed text-lg">
                            TECTRON ELECTRONIC APPLIANCES Co., W.L.L. (TECTRON Co.) is a Kuwait-based company engaged in the
                            supply, installation, and technical support of laboratory, diagnostic, analytical, industrial,
                            and scientific equipment and systems. The company operates in accordance with applicable Kuwait laws,
                            regulations, and procurement requirements, and serves government, healthcare, academic, research,
                            and industrial institutions.
                        </p>
                    </div>
                </div>
            </section>

            <section className="section-padding bg-light-gray" style={{ paddingTop: '20px' }}>
                <div className="container">
                    <div className="max-w-4xl mx-auto  ">
                        <h2 className="text-3xl font-bold text-navy mb-4">Company Structure & Scope of Activities</h2>
                        <p className="text-gray leading-relaxed text-lg">
                            TECTRON Co. operates through dedicated business divisions covering the following areas:
                        </p>
                        <ul className="text-navy font-medium text-lg" style={{ display: 'inline-block', textAlign: 'left', marginTop: '24px', listStyleType: 'disc', paddingLeft: '20px' }}>
                            <li style={{ marginBottom: '8px' }}>Health Care Services & Medical Supplies</li>
                            <li style={{ marginBottom: '8px' }}>Health Care Laboratory Instruments & Supplies</li>
                            <li style={{ marginBottom: '8px' }}>Diagnostics & Life Sciences Technologies</li>
                            <li style={{ marginBottom: '8px' }}>Analytical Instrumentation & Educational Laboratory Supplies</li>
                            <li style={{ marginBottom: '8px' }}>General Instruments & Machinery</li>
                            <li style={{ marginBottom: '8px' }}>Technical Service & Maintenance</li>
                        </ul>
                        <p className="text-gray text-lg leading-relaxed mt-8">
                            These divisions collectively support a wide range of laboratory, healthcare,
                            research, industrial, and institutional applications.
                        </p>
                    </div>
                </div>
            </section>

            <section className="section-padding" style={{ paddingTop: '20px' }}>
                <div className="container">
                    <div className="max-w-4xl mx-auto ">
                        <h2 className="text-3xl font-bold text-navy mb-6">Supply, Installation & Support</h2>
                        <p className="text-gray mb- text-lg leading-relaxed">
                            For products and systems supplied by TECTRON Co., services may include delivery, installation,
                            commissioning, operator training, and application-level support, subject to contractual scope
                            and manufacturer authorization.
                        </p>
                        <p className="text-gray text-lg leading-relaxed ">
                            Warranty, preventive maintenance, corrective maintenance, and repair services are provided
                            subject to contractual scope and manufacturer authorization, in accordance with manufacturer
                            guidelines, contractual terms, and applicable regulatory requirements.
                        </p>
                    </div>
                </div>
            </section>

            <section className="section-padding bg-light-gray" style={{ paddingTop: '20px' }}>
                <div className="container">
                    <div className="max-w-4xl mx-auto text-center">
                        <h2 className="text-3xl font-bold text-navy mb-6">Compliance & Governance</h2>
                        <p className="text-gray text-lg leading-relaxed">
                            TECTRON Co. conducts its business in compliance with applicable Kuwait Ministry of Health (MOH),
                            Central Tenders Committee (CTC), and other relevant regulatory and procurement requirements.
                            All supplies and services are subject to applicable approvals, specifications, and contractual obligations.
                        </p>
                    </div>
                </div>
            </section>

            <section className="section-padding" style={{ paddingTop: '20px' }}>
                <div className="container">
                    <div className="grid md:grid-cols-2 gap-12 align-start">
                        <div>
                            <h2 className="text-3xl font-bold text-blue mb-4">Quality & Management Commitment</h2>
                            <p className="text-gray text-lg leading-relaxed mb-2">
                                TECTRON Co. operates under a structured Quality Management System in accordance with ISO 9001:2015,
                                ensuring that quality, consistency, and continuous improvement are embedded across all operational activities,
                                including supply, installation, and technical service.
                            </p>
                            <p className="text-gray text-lg leading-relaxed mb-4">
                                The company is committed to meeting customer, regulatory, and stakeholder requirements through
                                documented procedures, trained personnel, and a systematic approach to risk management and performance improvement.
                            </p>
                        </div>
                        <div>
                            <h2 className="text-3x1 font-bold text-blue mb-4">Quality & Policies</h2>
                            <p className="text-gray text-lg leading-relaxed mb-2">
                                For further details on TECTRON Co.'s quality framework, governance practices, and corporate policies,
                                please refer to the Quality & Policies section of this website.
                            </p>
                            <p className="text-gray text-lg leading-relaxed mb-6">
                                This section provides access to company policies, regulatory statements, and related compliance
                                information applicable to TECTRON Co.'s operations.
                            </p>
                            <button className="btn btn-primary">View Quality & Policies</button>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
};

export default About;

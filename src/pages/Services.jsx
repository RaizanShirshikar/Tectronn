
import React from 'react';
import Industries from '../components/Industries';
import Capabilities from '../components/Capabilities';

const Services = () => {
    return (
        <div className="page-container" style={{ paddingTop: '30px' }} >
            <div className="section-padding bg-navy text-white text-center" style={{ paddingBottom: '1px' }} >
                <h1 className="mb-4 text-white">Our Services</h1>
                <p className="max-w-2xl mx-auto text-gray-300 ">
                   Technical Service & Maintenance (TSM) is a core operational division of TECTRON ELECTRONIC APPLIANCES Co., W.L.L. (TECTRON Co.), supporting the company's commitment to reliability, compliance, and long-term customer support. The division provides professional technical services including installation, commissioning, user training, warranty support, general technical support services, and preventive and corrective maintenance contracts.
TSM services are delivered by an in-house team of qualified and factory-trained engineers and technicians, supporting equipment installed at government ministries, public institutions, authorities, and private sector facilities across the State of Kuwait.
<br /><br />
Original spare parts are maintained in local stock to support prompt response and minimize equipment downtime. Where advanced repair or refurbishment is required, servicing is carried out at TECTRON's fully equipped workshops, subject to contractual scope and manufacturer authorization, using appropriate tools, test instruments, and manufacturer-recommended procedures.
All technical service activities are performed in accordance with applicable manufacturer guidelines, quality standards, contractual terms, and local regulatory requirements.
                </p>
            </div>
<div  style={{ marginTop: '10px' }}>

            <Industries  />
</div>

            <section className="section-padding bg-light-gray" style={{ paddingTop: '10px' }}>
                <div className="container">
                    <h2 className=" text-navy mb-12">Scope of Technical Services</h2>
                   

                    
                     <ul className="text-navy font-medium text-lg" style={{ display: 'inline-block', textAlign: 'left', marginTop: '24px', listStyleType: 'disc', paddingLeft: '20px', }}>
                            <li style={{ marginBottom: '8px' }}>Installation and commissioning</li>
                            <li style={{ marginBottom: '8px' }}>User training and operational support</li>
                            <li style={{ marginBottom: '8px' }}>Preventive and corrective maintenance</li>
                            <li style={{ marginBottom: '8px' }}>Warranty and post-warranty service subject to <br /> contractual terms and manufacturer authorization</li>
                            <li style={{ marginBottom: '8px' }}>Annual service and maintenance contracts</li>
                        
                        </ul>
                       
                </div>
            </section>

            {/* <Capabilities /> */}
        </div>
    );
};

export default Services;

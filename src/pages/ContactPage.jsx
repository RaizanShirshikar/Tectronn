
import React from 'react';
import Contact from '../components/Contact';

const ContactPage = () => {
    return (
        <div className="page-container" style={{ paddingTop: '30px' }}>
            <div className="section-padding bg-navy text-white text-center">
                <h1 className="mb-4 text-white">Get in Touch</h1>
                <p className="max-w-2xl mx-auto text-gray-300 " >
                    Have a project in mind? Our team is ready to discuss how we can help you achieve your manufacturing goals.
                </p>
            </div>

            <Contact />

            <div className="map-section h-96 w-full bg-gray-200">
                <iframe
                    title="Map"
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.1841262725966!2d-73.98773128459413!3d40.74844057932847!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c259a9b3117469%3A0xd134e199a405a163!2sEmpire%20State%20Building!5e0!3m2!1sen!2sus!4v1620000000000!5m2!1sen!2sus"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen=""
                    loading="lazy"
                ></iframe>
            </div>
        </div>
    );
};

export default ContactPage;

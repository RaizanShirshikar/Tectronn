
import React from 'react';
import { Phone, Mail, MapPin } from 'lucide-react';
import './Contact.css';

const Contact = () => {
    return (
        <section className="contact-section section-padding" id="contact">
            <div className="container contact-container">
                <div className="contact-info">
                    <h2 className="section-title text-navy">Call Us or Fill the Form</h2>
                    <div className="contact-details">
                        <div className="contact-item">
                            <Phone className="contact-icon" />
                            <div>
                                <h4>Phone</h4>
                                <p> +965 24830775 / 24814623</p>
                            </div>
                        </div>
                        <div className="contact-item">
                            <Mail className="contact-icon" />
                            <div>
                                <h4>Email</h4>
                                <p>tecadmin@tectron.com.kw</p>
                            </div>
                        </div>
                        <div className="contact-item">
                            <MapPin className="contact-icon" />
                            <div>
                                <h4>Address</h4>
                                <p>Old Shuwaikh Industrial Area
Block 1, Street 6, Plot 24
Shuwaikh, Kuwait</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="contact-form-wrapper">
                    <form className="contact-form">
                        <div className="form-group">
                            <label>Your Name</label>
                            <input type="text" placeholder="John Doe" />
                        </div>
                        <div className="form-group">
                            <label>Email Address</label>
                            <input type="email" placeholder="john@example.com" />
                        </div>
                        <div className="form-group">
                            <label>Subject</label>
                            <input type="text" placeholder="General Inquiry" />
                        </div>
                        <div className="form-group">
                            <label>Message</label>
                            <textarea placeholder="How can we help you?"></textarea>
                        </div>
                        <button type="submit" className="btn btn-primary w-full">Submit Message</button>
                    </form>
                </div>
            </div>
        </section>
    );
};

export default Contact;

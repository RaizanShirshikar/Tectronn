
import React from 'react';
import './NewsTestimonials.css';

const NewsTestimonials = () => {
    return (
        <section className="nt-section section-padding"style={{ paddingTop: '20px' }}>
            <div className="container nt-container">
                {/* News Column */}
                <div className="news-column">
                    <h2 className="section-title text-navy">Latest News</h2>
                    <div className="news-card">
                        <div className="news-date">
                            <span className="day">12</span>
                            <span className="month">Oct</span>
                        </div>
                        <div className="news-content">
                            <h4>Advanced Robotics in 2026</h4>
                            <p>Explore the future of automation with our latest research...</p>
                            <a href="#read" className="read-more">Read More →</a>
                        </div>
                    </div>
                    <div className="news-card">
                        <div className="news-date">
                            <span className="day">05</span>
                            <span className="month">Sep</span>
                        </div>
                        <div className="news-content">
                            <h4>Sustainable Manufacturing</h4>
                            <p>How we are reducing carbon footprint in heavy industries...</p>
                            <a href="#read" className="read-more">Read More →</a>
                        </div>
                    </div>
                </div>

                {/* Testimonials Column */}
                <div className="testimonials-column">
                    <h2 className="section-title text-navy">Client Testimonials</h2>
                    <div className="testimonial-card">
                        <div className="stars">★★★★★</div>
                        <p className="quote">
                            "Tectron's machinery has revolutionized our production line. The efficiency gains were immediate and support is outstanding."
                        </p>
                        <div className="client-info">
                            <div className="client-avatar"></div>
                            <div>
                                <h5>Robert Fox</h5>
                                <span>CEO, Leather Co.</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default NewsTestimonials;

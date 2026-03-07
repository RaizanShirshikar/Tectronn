import React, { useState } from 'react';
import './Product.css';

// Replace these imports with your actual product images
import productImg1 from '../assets/images/health.png';
import productImg2 from '../assets/images/diagnostics.jpg.png';
import productImg3 from '../assets/images/analytical.jpg.png';
import productImg4 from '../assets/images/materials.jpg.png';
import productImg5 from '../assets/images/general.jpg.png'; // replace
import productImg6 from '../assets/images/technical.jpg.png'; // replace

const products = [
    {
        id: 1,
        // tag: 'Health Care Services & Supplies',
        name: 'Health Care Services & Supplies',
        description: 'The company supplies automated laboratory analyzers, laboratory automation systems, and laboratory-related equipment and accessories for use in hematology, biochemistry, microbiology,etc.',
        image: productImg1,
        badge: 'Bestseller',
    },
    {
        id: 2,
        // tag: 'Robotics',
        name: 'Diagnostics & Life Sciences Technologies',
        description: 'The company provides diagnostic and life sciences technologies and instrumentation supporting biomedical research, advanced laboratory workflows, reference and specialty laboratories, and scientific applications.',
        image: productImg2,
        badge: 'New',
    },
    {
        id: 3,
        // tag: 'Conveyance',
        name: 'Analytical Instrumentation & Educational Laboratory Supplies',
        description: 'The company supplies analytical instrumentation, laboratory consumables, and educational laboratory equipment for use in research, quality control, training, forensic, environmental, and industrial monitoring applications.',
        image: productImg3,
        badge: null,
    },
    {
        id: 4,
        // tag: 'Monitoring',
        name: 'Materials Testing & Structural Evaluation Systems',
        description: 'The company supplies materials testing and structural evaluation systems for use in engineering, research, quality assurance, and educational laboratory environments.',
        image: productImg4,
        badge: null,
    },
    {
        id: 5,
        // tag: 'Cutting',
        name: 'General Instruments & Machinery',
        description: 'The company supplies general instruments, machinery, and associated systems supporting laboratory, industrial, logistics, and packaging operations.',
        image: productImg5,
        badge: 'Popular',
    },
    {
        id: 6,
        tag: 'Safety',
        name: 'Technical Service & Maintenance',
        description: 'The company provides technical service and maintenance support for the systems and equipment within its scope of supply.Services include preventive and corrective maintenance, annual maintenance contracts, equipment inspection.',
        image: productImg6,
        badge: null,
    },
];

const Products = () => {
    const [hovered, setHovered] = useState(null);

    return (
        <div className="products-page">
            {/* Background grid lines */}
            <div className="products-bg-grid" aria-hidden="true" />

            <div className="products-container">
                {/* Header */}
                <div className="products-header">
                    <span className="products-eyebrow">What We Build</span>
                    <h1 className="products-title">
                        Our Products
                    </h1>
                    <p className="products-subtitle">
                        Industrial-grade machinery and systems engineered for performance, precision, and reliability.
                    </p>
                </div>

                {/* Grid */}
                <div className="products-grid">
                    {products.map((product, index) => (
                        <article
                            key={product.id}
                            className={`product-card ${hovered === product.id ? 'is-hovered' : ''}`}
                            onMouseEnter={() => setHovered(product.id)}
                            onMouseLeave={() => setHovered(null)}
                            style={{ '--delay': `${index * 0.08}s` }}
                        >
                            {/* Image */}
                            <div className="product-card__image-wrap">
                                <img
                                    src={product.image}
                                    alt={product.name}
                                    className="product-card__image"
                                />
                                <div className="product-card__image-overlay" />
                                {product.badge && (
                                    <span className="product-card__badge">{product.badge}</span>
                                )}
                            </div>

                            {/* Content */}
                            <div className="product-card__body">
                                <span className="product-card__tag">{product.tag}</span>
                                <h2 className="product-card__name">{product.name}</h2>
                                <p className="product-card__desc">{product.description}</p>
                                {/* <a href={`/products/${product.id}`} className="product-card__cta">
                                    View Details
                                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                                        <path d="M3 8H13M13 8L9 4M13 8L9 12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                </a> */}
                            </div>

                            {/* Animated border */}
                            <div className="product-card__border" aria-hidden="true" />
                        </article>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Products;
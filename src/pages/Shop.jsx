
import React from 'react';
import { ShoppingCart } from 'lucide-react';
import shopImg1 from '../assets/images/shop1.png';
import shopImg2 from '../assets/images/shop2.png';
import shopImg3 from '../assets/images/capabilities.png'; // Reusing robot arm
import shopImg4 from '../assets/images/hero.png'; // Reusing hero machine
import shopImg5 from '../assets/images/production1.png'; // Reusing assembly
import shopImg6 from '../assets/images/production2.png'; // Reusing metal plant

const products = [
    { id: 1, name: "Conveyor Belt X1", price: "$12,500", category: "Transport", image: shopImg1 },
    { id: 2, name: "Hydraulic Press 50T", price: "$28,000", category: "Heavy Duty", image: shopImg2 },
    { id: 3, name: "Robotic Arm Pro", price: "$45,000", category: "Automation", image: shopImg3 },
    { id: 4, name: "Advanced Processing Unit", price: "$32,500", category: "Machining", image: shopImg4 },
    { id: 5, name: "Assembly Line Module", price: "$55,000", category: "Transport", image: shopImg5 },
    { id: 6, name: "Laser Cutting Station", price: "$18,900", category: "Cutting", image: shopImg6 },
];

const Shop = () => {
    return (
        <div className="page-container section-padding">
            <div className="container">
                <div className="flex justify-between items-center mb-12">
                    <h1 className="text-navy">Our Products</h1>
                    <div className="flex gap-4">
                        <select className="p-2 border rounded-md text-gray-700">
                            <option>All Categories</option>
                            <option>Transport</option>
                            <option>Automation</option>
                            <option>Machining</option>
                        </select>
                        <select className="p-2 border rounded-md text-gray-700">
                            <option>Sort by Price</option>
                            <option>Sort by Name</option>
                        </select>
                    </div>
                </div>

                <div className="shop-grid">
                    {products.map(product => (
                        <div key={product.id} className="product-card border rounded-lg overflow-hidden group">
                            <div className="product-image h-64 bg-gray-100 relative overflow-hidden">
                                <img src={product.image} alt={product.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                    <button className="bg-white text-primary-blue px-6 py-2 rounded-full font-semibold hover:bg-primary-blue hover:text-white transition-colors">
                                        View Details
                                    </button>
                                </div>
                            </div>
                            <div className="p-5">
                                <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">{product.category}</span>
                                <h3 className="text-lg text-navy font-bold mt-1 mb-2">{product.name}</h3>
                                <div className="flex justify-between items-center">
                                    <span className="text-primary-blue font-bold text-xl">{product.price}</span>
                                    <button className="p-2 bg-gray-100 rounded-full hover:bg-primary-blue hover:text-white transition-colors">
                                        <ShoppingCart size={20} />
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Shop;

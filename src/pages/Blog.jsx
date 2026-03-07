
import React from 'react';
import { Calendar, User } from 'lucide-react';
import '../components/NewsTestimonials.css';
import blogImg1 from '../assets/images/production1.png'; // Reusing
import blogImg2 from '../assets/images/production2.png'; // Reusing
import blogImg3 from '../assets/images/hero.png'; // Reusing hero
import blogImg4 from '../assets/images/capabilities.png'; // Reusing robot

const blogPosts = [
    {
        id: 1,
        title: "The Future of Automation in 2026",
        date: "Oct 12, 2026",
        author: "John Engineer",
        excerpt: "Discover how AI and robotics are reshaping the factory floor...",
        image: blogImg4
    },
    {
        id: 2,
        title: "Sustainable Manufacturing Practices",
        date: "Sep 28, 2026",
        author: "Sarah Green",
        excerpt: "Reducing carbon footprint while maintaining high output efficiency...",
        image: blogImg2
    },
    {
        id: 3,
        title: "Top 5 Maintenance Tips for Heavy Machinery",
        date: "Sep 15, 2026",
        author: "Mike Technician",
        excerpt: "Extend the lifespan of your equipment with these essential maintenance routines...",
        image: blogImg3
    },
    {
        id: 4,
        title: "Industry 4.0: What You Need to Know",
        date: "Aug 30, 2026",
        author: "Tech Team",
        excerpt: "Understanding the fourth industrial revolution and its impact on your business...",
        image: blogImg1
    }
];

const Blog = () => {
    return (
        <div className="page-container section-padding" style={{ paddingTop: '30px' }}>
            <div className="container">
                <h1 className="text-center text-navy mb-12">Latest News & Insights</h1>
                <div className="blog-grid">
                    {blogPosts.map(post => (
                        <article key={post.id} className="blog-card border rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-all">
                            <div className="blog-image h-48 bg-gray-200">
                                {/* Ideally replace with real images */}
                                <img src={post.image} alt={post.title} className="w-full h-full object-cover" />
                            </div>
                            <div className="p-6">
                                <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
                                    <span className="flex items-center gap-1"><Calendar size={14} /> {post.date}</span>
                                    <span className="flex items-center gap-1"><User size={14} /> {post.author}</span>
                                </div>
                                <h2 className="text-xl text-navy font-bold mb-3 hover:text-primary-blue cursor-pointer">{post.title}</h2>
                                <p className="text-gray mb-4">{post.excerpt}</p>
                                <a href={`/blog/${post.id}`} className="text-primary-blue font-semibold hover:underline">Read More →</a>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Blog;

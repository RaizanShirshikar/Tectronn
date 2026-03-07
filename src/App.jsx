import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import ScrollToTop from './components/ScrollToTop';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Pages
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Blog from './pages/Blog';

import ContactPage from './pages/ContactPage';

import './App.css';
import Products from './pages/Product';
import Policies from './pages/Policies';


function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="App">
        <Navbar  />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
           <Route path="/products" element={<Products />} /> 

<Route path="/policies" element={<Policies />} /> 
          <Route path="/contact" element={<ContactPage />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

export default App;

import React from 'react';
import Navbar from '../components/public/Navbar';
import Hero from '../components/public/Hero';
import About from '../components/public/About';
import Venues from '../components/public/Venues';
import Services from '../components/public/Services';
import Gallery from '../components/public/Gallery';
import Packages from '../components/public/Packages';
import Testimonials from '../components/public/Testimonials';
import Contact from '../components/public/Contact';
import Footer from '../components/public/Footer';

export default function PublicSite() {
  return (
    <div className="bg-primary-cream min-h-screen text-primary-dark font-sans">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Venues />
        <Services />
        <Gallery />
        <Packages />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

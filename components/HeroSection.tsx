
import React from 'react';

const HeroSection: React.FC = () => {
  return (
    <section id="home" className="py-24 md:py-32 relative overflow-hidden">
       <div 
        className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(56,189,248,0.3),rgba(255,255,255,0))] opacity-40">
      </div>
      <div className="container mx-auto px-6 text-center relative">
        <h1 className="text-4xl md:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-sky-500 leading-tight">
          Smart Tourist Safety Monitoring & Incident Response System
        </h1>
        <p className="mt-6 text-lg md:text-xl text-slate-300 max-w-3xl mx-auto">
          Using AI, Geo-Fencing & Blockchain-based Digital ID to create a secure and intelligent safety net for tourists across India.
        </p>
        <div className="mt-10">
          <a href="#problem" className="bg-cyan-500 hover:bg-cyan-600 text-white font-bold py-3 px-8 rounded-full transition-transform duration-300 transform hover:scale-105 shadow-lg shadow-cyan-500/20">
            Discover the Solution
          </a>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;

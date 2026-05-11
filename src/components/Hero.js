import React from 'react';

const Hero = () => {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center px-4 sm:px-6 pt-20"
    >
      <div className="max-w-4xl mx-auto text-center">
        <p className="text-primary font-medium mb-4 animate-fade-in">
          Hello, I'm
        </p>
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-bold mb-6">
          <span className="gradient-text">Angath Subramaniam</span>
        </h1>
        <h2 className="text-xl sm:text-2xl md:text-3xl text-slate-400 mb-8">
          Frontend Developer & UI Enthusiast
        </h2>
        <p className="text-slate-400 max-w-2xl mx-auto mb-10 text-lg leading-relaxed">
          I build responsive, user-friendly websites and web applications using modern technologies.
          Passionate about clean code and great user experiences.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#projects"
            className="px-8 py-3 bg-primary hover:bg-blue-600 text-white rounded-lg font-medium transition-all duration-300 hover:scale-105"
          >
            View My Work
          </a>
          <a
            href="#contact"
            className="px-8 py-3 border border-slate-600 hover:border-primary text-slate-300 hover:text-primary rounded-lg font-medium transition-all duration-300 hover:scale-105"
          >
            Contact Me
          </a>
        </div>

        {/* Scroll indicator */}
        <div className="mt-16 animate-bounce">
          <a href="#about" className="text-slate-500 hover:text-primary transition-colors">
            <svg className="w-6 h-6 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;

import React from 'react';
import { ArrowRight, Mail } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';

const Hero = () => {
  return (
    <section id="home" className="hero-section">
      <div className="shape shape-1"></div>
      <div className="shape shape-2"></div>
      
      <div className="container hero-content">
        <div className="hero-badge animate-fade-in">
          Available for new opportunities
        </div>
        
        <h1 className="hero-title animate-fade-in delay-100">
          Hi, I'm Venu <br />
          <span className="text-gradient">Full Stack Developer</span>
        </h1>
        
        <p className="hero-description animate-fade-in delay-200">
          I build exceptional and accessible digital experiences for the web.
          Focused on creating performant, beautiful, and interactive applications.
        </p>
        
        <div className="hero-buttons animate-fade-in delay-300">
          <a href="#projects" className="btn btn-primary">
            View My Work <ArrowRight size={20} style={{ marginLeft: '8px' }} />
          </a>
          <a href="#contact" className="btn btn-outline">
            Contact Me
          </a>
        </div>

        <div className="social-links animate-fade-in delay-300" style={{ marginTop: '3rem', justifyContent: 'flex-start' }}>
          <a href="https://github.com" target="_blank" rel="noreferrer"><FaGithub size={24} /></a>
          <a href="https://linkedin.com" target="_blank" rel="noreferrer"><FaLinkedin size={24} /></a>
          <a href="mailto:hello@example.com"><Mail size={24} /></a>
        </div>
      </div>
    </section>
  );
};

export default Hero;

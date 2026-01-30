import React from 'react';
import { Github, Linkedin, Twitter, Mail, ArrowDown } from 'lucide-react';
import { Button } from './ui/button';
import { personalInfo } from '../mockData';

const HeroSection = () => {
  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToAbout = () => {
    const element = document.getElementById('about');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 animated-gradient relative overflow-hidden">
      {/* Animated background particles */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute w-96 h-96 bg-blue-500/10 rounded-full blur-3xl top-20 left-10 floating-particle"></div>
        <div className="absolute w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl bottom-20 right-10 floating-particle" style={{animationDelay: '2s'}}></div>
        <div className="absolute w-64 h-64 bg-purple-500/10 rounded-full blur-3xl top-1/2 left-1/2 floating-particle" style={{animationDelay: '4s'}}></div>
      </div>

      <div className="container mx-auto px-6 py-32 md:py-20 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Greeting */}
          <div className="mb-6 animate-fadeIn">
            <span className="inline-block px-4 py-2 bg-blue-500/20 text-blue-400 rounded-full text-sm font-medium border border-blue-500/30 glow-on-hover">
              Welcome to my portfolio
            </span>
          </div>

          {/* Main Heading */}
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 animate-fadeIn">
            Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400 text-glow">{personalInfo.name}</span>
          </h1>

          {/* Subtitle */}
          <p className="text-xl md:text-2xl text-slate-300 mb-4 font-medium animate-fadeIn">
            {personalInfo.title}
          </p>

          {/* Tagline */}
          <p className="text-lg md:text-xl text-slate-400 mb-12 max-w-3xl mx-auto animate-fadeIn">
            {personalInfo.tagline}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12 animate-fadeIn">
            <Button
              onClick={scrollToContact}
              size="lg"
              className="bg-blue-600 hover:bg-blue-500 text-white text-lg px-8 py-6 ripple-effect button-press glow-on-hover border border-blue-500"
            >
              <Mail className="mr-2" size={20} />
              Get In Touch
            </Button>
            <Button
              onClick={scrollToAbout}
              size="lg"
              variant="outline"
              className="border-2 border-slate-600 hover:border-blue-500 text-slate-300 hover:text-blue-400 text-lg px-8 py-6 bg-slate-800/50 backdrop-blur-sm ripple-effect button-press glow-on-hover"
            >
              Learn More
            </Button>
          </div>

          {/* Social Links */}
          <div className="flex justify-center space-x-6 mb-12 animate-fadeIn">
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-400 hover:text-blue-400 transition-all duration-300 hover:scale-125 glow-on-hover"
            >
              <Github size={28} />
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-400 hover:text-blue-400 transition-all duration-300 hover:scale-125 glow-on-hover"
            >
              <Linkedin size={28} />
            </a>
            <a
              href={personalInfo.twitter}
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-400 hover:text-blue-400 transition-all duration-300 hover:scale-125 glow-on-hover"
            >
              <Twitter size={28} />
            </a>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <ArrowDown className="text-slate-400" size={32} />
      </div>
    </section>
  );
};

export default HeroSection;

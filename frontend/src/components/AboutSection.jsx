import React from 'react';
import { CheckCircle } from 'lucide-react';
import { personalInfo, aboutMe } from '../mockData';

const AboutSection = () => {
  return (
    <section id="about" className="py-24 bg-slate-900">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              About Me
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-cyan-500 mx-auto"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left: Image Placeholder */}
            <div className="order-2 md:order-1">
              <div className="relative">
                <div className="w-full aspect-square bg-gradient-to-br from-blue-900/30 to-cyan-900/30 rounded-2xl overflow-hidden shadow-xl border border-blue-500/30 glow-on-hover shine-effect">
                  <div className="w-full h-full flex items-center justify-center">
                    <div className="text-center">
                      <div className="w-32 h-32 bg-gradient-to-br from-blue-600 to-cyan-600 rounded-full mx-auto mb-4 flex items-center justify-center text-white text-5xl font-bold shadow-lg shadow-blue-500/50">
                        {personalInfo.name.split(' ').map(word => word[0]).join('')}
                      </div>
                      <p className="text-slate-400 text-sm">Profile Image Placeholder</p>
                    </div>
                  </div>
                </div>
                {/* Decorative element */}
                <div className="absolute -bottom-6 -right-6 w-40 h-40 bg-gradient-to-br from-blue-600 to-cyan-600 rounded-2xl -z-10 blur-xl opacity-50"></div>
              </div>
            </div>

            {/* Right: Content */}
            <div className="order-1 md:order-2">
              <p className="text-lg text-slate-300 mb-6 leading-relaxed">
                {aboutMe.description}
              </p>

              {/* Highlights */}
              <div className="space-y-4 mb-8">
                {aboutMe.highlights.map((highlight, index) => (
                  <div key={index} className="flex items-start group">
                    <CheckCircle className="text-blue-400 mr-3 mt-1 flex-shrink-0 group-hover:scale-110 transition-transform" size={20} />
                    <p className="text-slate-300 group-hover:text-white transition-colors">{highlight}</p>
                  </div>
                ))}
              </div>

              {/* Contact Info */}
              <div className="bg-slate-800/50 p-6 rounded-lg border border-slate-700 backdrop-blur-sm glow-on-hover">
                <div className="space-y-2">
                  <p className="text-slate-300">
                    <span className="font-semibold text-blue-400">Location:</span> {personalInfo.location}
                  </p>
                  <p className="text-slate-300">
                    <span className="font-semibold text-blue-400">Email:</span>{' '}
                    <a href={`mailto:${personalInfo.email}`} className="text-cyan-400 hover:text-cyan-300 hover:underline transition-colors">
                      {personalInfo.email}
                    </a>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;

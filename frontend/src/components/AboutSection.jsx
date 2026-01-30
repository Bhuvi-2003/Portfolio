import React from 'react';
import { CheckCircle } from 'lucide-react';
import { personalInfo, aboutMe } from '../mockData';

const AboutSection = () => {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
              About Me
            </h2>
            <div className="w-20 h-1 bg-blue-600 mx-auto"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left: Image Placeholder */}
            <div className="order-2 md:order-1">
              <div className="relative">
                <div className="w-full aspect-square bg-gradient-to-br from-blue-100 to-cyan-100 rounded-2xl overflow-hidden shadow-xl">
                  <div className="w-full h-full flex items-center justify-center">
                    <div className="text-center">
                      <div className="w-32 h-32 bg-blue-600 rounded-full mx-auto mb-4 flex items-center justify-center text-white text-5xl font-bold">
                        {personalInfo.name.split(' ').map(word => word[0]).join('')}
                      </div>
                      <p className="text-slate-600 text-sm">Profile Image Placeholder</p>
                    </div>
                  </div>
                </div>
                {/* Decorative element */}
                <div className="absolute -bottom-6 -right-6 w-40 h-40 bg-blue-600 rounded-2xl -z-10"></div>
              </div>
            </div>

            {/* Right: Content */}
            <div className="order-1 md:order-2">
              <p className="text-lg text-slate-700 mb-6 leading-relaxed">
                {aboutMe.description}
              </p>

              {/* Highlights */}
              <div className="space-y-4 mb-8">
                {aboutMe.highlights.map((highlight, index) => (
                  <div key={index} className="flex items-start">
                    <CheckCircle className="text-blue-600 mr-3 mt-1 flex-shrink-0" size={20} />
                    <p className="text-slate-700">{highlight}</p>
                  </div>
                ))}
              </div>

              {/* Contact Info */}
              <div className="bg-slate-50 p-6 rounded-lg">
                <div className="space-y-2">
                  <p className="text-slate-700">
                    <span className="font-semibold">Location:</span> {personalInfo.location}
                  </p>
                  <p className="text-slate-700">
                    <span className="font-semibold">Email:</span>{' '}
                    <a href={`mailto:${personalInfo.email}`} className="text-blue-600 hover:underline">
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

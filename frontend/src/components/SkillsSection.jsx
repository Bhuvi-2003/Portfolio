import React from 'react';
import { Badge } from './ui/badge';
import { skills } from '../mockData';

const SkillsSection = () => {
  return (
    <section id="skills" className="py-24 bg-slate-800">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Skills & Technologies
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-cyan-500 mx-auto mb-4"></div>
            <p className="text-slate-400 text-lg max-w-2xl mx-auto">
              A comprehensive toolkit for building modern, scalable applications
            </p>
          </div>

          {/* Skills Grid */}
          <div className="space-y-10">
            {Object.entries(skills).map(([category, skillList], index) => (
              <div
                key={category}
                className="bg-slate-900/50 p-8 rounded-xl border border-slate-700 backdrop-blur-sm hover:border-blue-500/50 transition-all duration-300 glow-on-hover shine-effect"
              >
                <h3 className="text-2xl font-bold text-white mb-6 flex items-center">
                  <span className="text-blue-400 mr-3">{'0' + (index + 1)}</span>
                  {category}
                </h3>
                <div className="flex flex-wrap gap-3">
                  {skillList.map((skill) => (
                    <Badge
                      key={skill}
                      variant="secondary"
                      className="px-4 py-2 text-sm font-medium bg-blue-500/20 text-blue-300 hover:bg-blue-500/30 hover:text-blue-200 transition-all duration-300 border border-blue-500/30 pulse-animation cursor-pointer"
                    >
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;

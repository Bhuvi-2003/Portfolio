import React from 'react';
import { Award, Cloud, Container, Database, Package, BarChart } from 'lucide-react';
import { certifications } from '../mockData';

const iconMap = {
  Cloud: Cloud,
  Container: Container,
  Database: Database,
  Award: Award,
  BarChart: BarChart,
  Package: Package
};

const CertificationsSection = () => {
  return (
    <section id="certifications" className="py-24 bg-slate-900">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Certifications
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-cyan-500 mx-auto mb-4"></div>
            <p className="text-slate-400 text-lg max-w-2xl mx-auto">
              Professional certifications demonstrating expertise and commitment to continuous learning
            </p>
          </div>

          {/* Certifications Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {certifications.map((cert) => {
              const Icon = iconMap[cert.icon] || Award;
              return (
                <div
                  key={cert.id}
                  className="bg-slate-800/50 border-2 border-slate-700 rounded-xl p-6 hover:border-blue-500 backdrop-blur-sm transition-all duration-300 group glow-on-hover shine-effect cursor-pointer"
                >
                  {/* Icon */}
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-lg flex items-center justify-center mb-4 group-hover:from-blue-500 group-hover:to-cyan-500 transition-all duration-300 border border-blue-500/30">
                    <Icon className="text-blue-400 group-hover:text-white group-hover:scale-110 transition-all" size={32} />
                  </div>

                  {/* Content */}
                  <h3 className="text-lg font-bold text-white mb-2 group-hover:text-blue-400 transition-colors">
                    {cert.name}
                  </h3>
                  <p className="text-slate-400 text-sm mb-3">{cert.issuer}</p>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-500">{cert.date}</span>
                    <span className="text-blue-400 font-medium">{cert.credentialId}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CertificationsSection;

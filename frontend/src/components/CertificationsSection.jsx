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
    <section id="certifications" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
              Certifications
            </h2>
            <div className="w-20 h-1 bg-blue-600 mx-auto mb-4"></div>
            <p className="text-slate-600 text-lg max-w-2xl mx-auto">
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
                  className="bg-white border-2 border-slate-200 rounded-xl p-6 hover:border-blue-600 hover:shadow-lg transition-all duration-300 group"
                >
                  {/* Icon */}
                  <div className="w-16 h-16 bg-blue-100 rounded-lg flex items-center justify-center mb-4 group-hover:bg-blue-600 transition-colors">
                    <Icon className="text-blue-600 group-hover:text-white transition-colors" size={32} />
                  </div>

                  {/* Content */}
                  <h3 className="text-lg font-bold text-slate-900 mb-2">
                    {cert.name}
                  </h3>
                  <p className="text-slate-600 text-sm mb-3">{cert.issuer}</p>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-500">{cert.date}</span>
                    <span className="text-blue-600 font-medium">{cert.credentialId}</span>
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

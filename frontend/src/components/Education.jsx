import React from 'react';
import { educationData } from '../data/mockData';
import { GraduationCap } from 'lucide-react';

const Education = () => {
  return (
    <section id="education" className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-950/30">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold text-white mb-8 text-center">
          Education
        </h2>
        
        <div className="space-y-4">
          {educationData.map((edu) => (
            <div
              key={edu.id}
              className="relative bg-gradient-to-br from-blue-500/10 to-cyan-500/10 border border-blue-500/20 backdrop-blur-sm rounded-lg p-5 hover:scale-[1.01] transition-all duration-300 overflow-hidden group"
            >
              {/* Background decoration */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-white/5 to-transparent rounded-full blur-2xl group-hover:scale-150 transition-transform duration-500"></div>
              
              <div className="relative flex items-start gap-4">
                <div className="p-2 bg-blue-500/10 rounded-lg border border-blue-500/20">
                  <GraduationCap className="text-blue-400" size={20} />
                </div>
                <div className="flex-1">
                  <h3 className="text-white text-lg font-semibold mb-1">
                    {edu.degree}
                  </h3>
                  <p className="text-blue-400 text-sm mb-2">
                    {edu.institution}
                  </p>
                  <p className="text-gray-300 text-sm">{edu.description}</p>
                </div>
                <span className="text-gray-400 text-xs">{edu.period}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;

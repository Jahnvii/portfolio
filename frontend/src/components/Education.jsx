import React from 'react';
import { educationData } from '../data/mockData';
import { GraduationCap } from 'lucide-react';

const Education = () => {
  return (
    <section id="education" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-950/30">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold text-white mb-12">
          Education
        </h2>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {educationData.map((edu) => (
            <div
              key={edu.id}
              className="bg-gray-900/40 border border-gray-800 backdrop-blur-sm rounded-lg p-6 hover:border-gray-700 transition-all duration-300"
            >
              <div className="flex items-start gap-4">
                <div className="p-2.5 bg-gray-800/50 rounded-lg">
                  <GraduationCap className="text-gray-400" size={24} />
                </div>
                <div className="flex-1">
                  <h3 className="text-white text-xl font-semibold mb-2">
                    {edu.degree}
                  </h3>
                  <p className="text-gray-400 text-base mb-3">
                    {edu.institution}
                  </p>
                  <p className="text-gray-300 text-sm">{edu.description}</p>
                </div>
                <span className="text-gray-500 text-sm">{edu.period}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;

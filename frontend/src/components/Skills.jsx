import React from 'react';
import { skillsData } from '../data/mockData';
import { Code2, Server, Wrench, Palette } from 'lucide-react';

const categoryIcons = {
  'Frontend': Code2,
  'Backend': Server,
  'Tools & Others': Wrench,
  'Design': Palette
};

const Skills = () => {
  return (
    <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold text-white mb-12">
          Skills & Expertise
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillsData.map((category) => {
            const Icon = categoryIcons[category.category];
            
            return (
              <div
                key={category.id}
                className="bg-gray-900/40 border border-gray-800 backdrop-blur-sm rounded-lg p-6 hover:border-gray-700 transition-all duration-300"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-gray-800/50 rounded-lg text-gray-400">
                    {Icon && <Icon size={20} />}
                  </div>
                  <h3 className="text-white text-lg font-semibold">
                    {category.category}
                  </h3>
                </div>
                
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, index) => (
                    <span
                      key={index}
                      className="px-2.5 py-1 bg-gray-800/60 text-gray-300 rounded text-sm border border-gray-700/50 hover:bg-gray-800 hover:text-white transition-all duration-200"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;

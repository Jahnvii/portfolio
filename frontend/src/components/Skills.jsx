import React from 'react';
import { skillsData } from '../data/mockData';
import { Code2, Server, Wrench, Palette } from 'lucide-react';

const categoryIcons = {
  'Frontend': Code2,
  'Backend': Server,
  'Tools & Others': Wrench,
  'Design': Palette
};

const categoryColors = {
  'Frontend': 'from-sky-500/10 to-blue-500/10 border-sky-500/20',
  'Backend': 'from-emerald-500/10 to-green-500/10 border-emerald-500/20',
  'Tools & Others': 'from-orange-500/10 to-amber-500/10 border-orange-500/20',
  'Design': 'from-purple-500/10 to-pink-500/10 border-purple-500/20'
};

const categoryIconColors = {
  'Frontend': 'text-sky-400',
  'Backend': 'text-emerald-400',
  'Tools & Others': 'text-orange-400',
  'Design': 'text-purple-400'
};

const Skills = () => {
  return (
    <section id="skills" className="py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl font-bold text-white mb-8 text-center">
          Skills & Expertise
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {skillsData.map((category) => {
            const Icon = categoryIcons[category.category];
            const colorClass = categoryColors[category.category];
            const iconColorClass = categoryIconColors[category.category];
            
            return (
              <div
                key={category.id}
                className={`relative bg-gradient-to-br ${colorClass} border backdrop-blur-sm rounded-lg p-4 overflow-hidden group hover:scale-[1.02] transition-transform duration-300`}
              >
                {/* Background decoration */}
                <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-white/5 to-transparent rounded-full blur-2xl group-hover:scale-150 transition-transform duration-500"></div>
                
                {/* Header */}
                <div className="relative flex items-center gap-2.5 mb-3">
                  <div className={`p-1.5 bg-gray-900/50 rounded-md ${iconColorClass}`}>
                    {Icon && <Icon size={18} />}
                  </div>
                  <h3 className="text-white text-base font-semibold">
                    {category.category}
                  </h3>
                </div>
                
                {/* Skills */}
                <div className="relative flex flex-wrap gap-1.5">
                  {category.skills.map((skill, index) => (
                    <span
                      key={index}
                      className="px-2.5 py-1 bg-gray-900/60 backdrop-blur-sm text-gray-200 rounded-md text-xs font-medium border border-gray-700/50 hover:bg-gray-800/60 hover:border-gray-600 transition-all duration-200 cursor-default"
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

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
  'Frontend': 'from-sky-500/20 to-blue-500/20 border-sky-500/30',
  'Backend': 'from-emerald-500/20 to-green-500/20 border-emerald-500/30',
  'Tools & Others': 'from-orange-500/20 to-amber-500/20 border-orange-500/30',
  'Design': 'from-purple-500/20 to-pink-500/20 border-purple-500/30'
};

const categoryIconColors = {
  'Frontend': 'text-sky-400',
  'Backend': 'text-emerald-400',
  'Tools & Others': 'text-orange-400',
  'Design': 'text-purple-400'
};

const Skills = () => {
  return (
    <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-white mb-12 text-center">
          Skills & Expertise
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {skillsData.map((category) => {
            const Icon = categoryIcons[category.category];
            const colorClass = categoryColors[category.category];
            const iconColorClass = categoryIconColors[category.category];
            
            return (
              <div
                key={category.id}
                className={`relative bg-gradient-to-br ${colorClass} border backdrop-blur-sm rounded-xl p-6 overflow-hidden group hover:scale-[1.02] transition-transform duration-300`}
              >
                {/* Background decoration */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-white/5 to-transparent rounded-full blur-3xl group-hover:scale-150 transition-transform duration-500"></div>
                
                {/* Header */}
                <div className="relative flex items-center gap-3 mb-4">
                  <div className={`p-2.5 bg-gray-900/50 rounded-lg ${iconColorClass}`}>
                    {Icon && <Icon size={24} />}
                  </div>
                  <h3 className="text-white text-xl font-semibold">
                    {category.category}
                  </h3>
                </div>
                
                {/* Skills */}
                <div className="relative flex flex-wrap gap-2">
                  {category.skills.map((skill, index) => (
                    <span
                      key={index}
                      className="px-3 py-1.5 bg-gray-900/70 backdrop-blur-sm text-gray-200 rounded-lg text-sm font-medium border border-gray-700/50 hover:bg-gray-800/70 hover:border-gray-600 transition-all duration-200 cursor-default"
                      style={{
                        animationDelay: `${index * 0.1}s`
                      }}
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

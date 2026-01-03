import React from 'react';
import { projectsData } from '../data/mockData';
import { ExternalLink, Github } from 'lucide-react';

const Projects = () => {
  return (
    <section id="projects" className="py-20">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold text-white mb-12 text-center px-4 sm:px-6 lg:px-8">
          Featured Projects
        </h2>
        
        {/* Horizontal Scrolling Container */}
        <div className="relative">
          <div className="overflow-x-auto overflow-y-hidden scrollbar-hide px-4 sm:px-6 lg:px-8">
            <div className="flex gap-6 pb-4" style={{ scrollSnapType: 'x mandatory' }}>
              {projectsData.map((project) => (
                <div
                  key={project.id}
                  className="flex-shrink-0 w-[400px] bg-gray-900/50 border border-gray-800 rounded-lg backdrop-blur-sm hover:bg-gray-900/70 transition-all duration-300 hover:border-sky-400/30 overflow-hidden group"
                  style={{ scrollSnapAlign: 'start' }}
                >
                  {/* macOS Window Chrome */}
                  <div className="bg-gray-800/80 border-b border-gray-700/50 px-4 py-3 flex items-center gap-2">
                    <div className="flex items-center gap-1.5">
                      <div className="w-3 h-3 rounded-full bg-red-500 hover:bg-red-600 transition-colors cursor-pointer"></div>
                      <div className="w-3 h-3 rounded-full bg-yellow-500 hover:bg-yellow-600 transition-colors cursor-pointer"></div>
                      <div className="w-3 h-3 rounded-full bg-green-500 hover:bg-green-600 transition-colors cursor-pointer"></div>
                    </div>
                    <div className="flex-1"></div>
                    <div className="flex gap-2">
                      <a
                        href={project.github}
                        className="text-gray-400 hover:text-sky-400 transition-colors"
                        onClick={(e) => e.preventDefault()}
                      >
                        <Github size={16} />
                      </a>
                      <a
                        href={project.link}
                        className="text-gray-400 hover:text-sky-400 transition-colors"
                        onClick={(e) => e.preventDefault()}
                      >
                        <ExternalLink size={16} />
                      </a>
                    </div>
                  </div>
                  
                  {/* Project Image */}
                  <div className="relative overflow-hidden h-48">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  
                  {/* Project Details */}
                  <div className="p-5">
                    <h3 className="text-white text-lg font-semibold mb-2">
                      {project.title}
                    </h3>
                    <p className="text-gray-400 text-sm mb-3 line-clamp-2">
                      {project.description}
                    </p>
                    
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag, index) => (
                        <span
                          key={index}
                          className="px-2 py-0.5 bg-sky-400/10 text-sky-400 rounded text-xs border border-sky-400/20"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        
        <p className="text-center text-gray-500 text-sm mt-6 px-4">
          Swipe or scroll horizontally to see more projects
        </p>
      </div>
    </section>
  );
};

export default Projects;

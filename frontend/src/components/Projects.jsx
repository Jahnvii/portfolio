import React from 'react';
import { projectsData } from '../data/mockData';
import { ExternalLink, Github } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/card';

const Projects = () => {
  return (
    <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-white mb-12 text-center">
          Featured Projects
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projectsData.map((project) => (
            <Card
              key={project.id}
              className="bg-gray-900/50 border-gray-800 backdrop-blur-sm hover:bg-gray-900/70 transition-all duration-300 hover:border-sky-400/30 overflow-hidden group"
            >
              <div className="relative overflow-hidden aspect-video">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900 to-transparent opacity-60"></div>
              </div>
              
              <CardHeader>
                <CardTitle className="text-white text-xl flex items-center justify-between">
                  {project.title}
                  <div className="flex gap-2">
                    <a
                      href={project.github}
                      className="text-gray-400 hover:text-sky-400 transition-colors"
                      onClick={(e) => e.preventDefault()}
                    >
                      <Github size={20} />
                    </a>
                    <a
                      href={project.link}
                      className="text-gray-400 hover:text-sky-400 transition-colors"
                      onClick={(e) => e.preventDefault()}
                    >
                      <ExternalLink size={20} />
                    </a>
                  </div>
                </CardTitle>
                <CardDescription className="text-gray-300">
                  {project.description}
                </CardDescription>
              </CardHeader>
              
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="px-2.5 py-1 bg-sky-400/10 text-sky-400 rounded-md text-xs border border-sky-400/20"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;

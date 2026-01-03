import React, { useState, useEffect } from 'react';
import { Github, Linkedin, Twitter, MapPin, Mail } from 'lucide-react';
import { aboutData } from '../data/mockData';

const Hero = () => {
  const [displayedName, setDisplayedName] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const fullName = aboutData.name;

  useEffect(() => {
    if (currentIndex < fullName.length) {
      const timeout = setTimeout(() => {
        setDisplayedName(prev => prev + fullName[currentIndex]);
        setCurrentIndex(prev => prev + 1);
      }, 100);
      return () => clearTimeout(timeout);
    }
  }, [currentIndex, fullName]);

  return (
    <section id="about" className="min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 pt-16">
      <div className="max-w-4xl mx-auto text-center">
        <div className="mb-8 animate-fadeIn">
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-4">
            {displayedName}
            <span className="animate-pulse">|</span>
          </h1>
          <p className="text-xl sm:text-2xl text-gray-400 mb-6">
            {aboutData.title}
          </p>
        </div>

        <p className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto leading-relaxed animate-fadeIn">
          {aboutData.description}
        </p>

        <div className="flex items-center justify-center gap-6 mb-8 text-gray-400 animate-fadeIn">
          <div className="flex items-center gap-2">
            <MapPin size={18} className="text-gray-500" />
            <span className="text-sm">{aboutData.location}</span>
          </div>
          <div className="flex items-center gap-2">
            <Mail size={18} className="text-gray-500" />
            <span className="text-sm">{aboutData.email}</span>
          </div>
        </div>

        <div className="flex items-center justify-center gap-6 animate-fadeIn">
          <a
            href={aboutData.social.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-white transition-colors p-2 hover:bg-gray-800/50 rounded-lg"
          >
            <Github size={24} />
          </a>
          <a
            href={aboutData.social.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-white transition-colors p-2 hover:bg-gray-800/50 rounded-lg"
          >
            <Linkedin size={24} />
          </a>
          <a
            href={aboutData.social.twitter}
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-white transition-colors p-2 hover:bg-gray-800/50 rounded-lg"
          >
            <Twitter size={24} />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;

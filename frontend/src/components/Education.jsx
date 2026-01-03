import React from 'react';
import { educationData } from '../data/mockData';
import { GraduationCap } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/card';

const Education = () => {
  return (
    <section id="education" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-950/30">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl font-bold text-white mb-12 text-center">
          Education
        </h2>
        
        <div className="space-y-6">
          {educationData.map((edu) => (
            <Card
              key={edu.id}
              className="bg-gray-900/50 border-gray-800 backdrop-blur-sm hover:bg-gray-900/70 transition-all duration-300 hover:border-sky-400/30"
            >
              <CardHeader>
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-sky-400/10 rounded-lg">
                    <GraduationCap className="text-sky-400" size={24} />
                  </div>
                  <div className="flex-1">
                    <CardTitle className="text-white text-xl mb-2">
                      {edu.degree}
                    </CardTitle>
                    <CardDescription className="text-sky-400 text-base">
                      {edu.institution}
                    </CardDescription>
                  </div>
                  <span className="text-gray-400 text-sm">{edu.period}</span>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-gray-300">{edu.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;

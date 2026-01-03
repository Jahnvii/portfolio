import React from 'react';
import { blogsData } from '../data/mockData';
import { Calendar, Clock } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/card';

const Research = () => {
  return (
    <section id="research" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-950/30">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl font-bold text-white mb-12 text-center">
          Research & Blogs
        </h2>
        
        <div className="space-y-6">
          {blogsData.map((blog) => (
            <Card
              key={blog.id}
              className="bg-gray-900/50 border-gray-800 backdrop-blur-sm hover:bg-gray-900/70 transition-all duration-300 hover:border-sky-400/30 cursor-pointer"
            >
              <CardHeader>
                <CardTitle className="text-white text-xl hover:text-sky-400 transition-colors">
                  {blog.title}
                </CardTitle>
                <CardDescription className="text-gray-300 text-base mt-2">
                  {blog.excerpt}
                </CardDescription>
              </CardHeader>
              
              <CardContent>
                <div className="flex items-center justify-between flex-wrap gap-4">
                  <div className="flex items-center gap-4 text-sm text-gray-400">
                    <div className="flex items-center gap-1.5">
                      <Calendar size={16} className="text-sky-400" />
                      <span>{blog.date}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Clock size={16} className="text-sky-400" />
                      <span>{blog.readTime}</span>
                    </div>
                  </div>
                  
                  <div className="flex flex-wrap gap-2">
                    {blog.tags.map((tag, index) => (
                      <span
                        key={index}
                        className="px-2 py-0.5 bg-gray-800/80 text-gray-400 rounded text-xs border border-gray-700/50"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Research;

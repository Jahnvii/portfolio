import React from 'react';
import { blogsData } from '../data/mockData';
import { Calendar, Clock } from 'lucide-react';

const Research = () => {
  return (
    <section id="research" className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-950/30">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold text-white mb-8 text-center">
          Research & Blogs
        </h2>
        
        <div className="space-y-4">
          {blogsData.map((blog) => (
            <div
              key={blog.id}
              className="relative bg-gradient-to-br from-purple-500/10 to-pink-500/10 border border-purple-500/20 backdrop-blur-sm rounded-lg p-5 hover:scale-[1.01] transition-all duration-300 cursor-pointer overflow-hidden group"
            >
              {/* Background decoration */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-white/5 to-transparent rounded-full blur-2xl group-hover:scale-150 transition-transform duration-500"></div>
              
              <div className="relative">
                <h3 className="text-white text-lg font-semibold hover:text-purple-400 transition-colors mb-2">
                  {blog.title}
                </h3>
                <p className="text-gray-300 text-sm mb-3">
                  {blog.excerpt}
                </p>
                
                <div className="flex items-center justify-between flex-wrap gap-3">
                  <div className="flex items-center gap-4 text-xs text-gray-400">
                    <div className="flex items-center gap-1.5">
                      <Calendar size={14} className="text-purple-400" />
                      <span>{blog.date}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Clock size={14} className="text-purple-400" />
                      <span>{blog.readTime}</span>
                    </div>
                  </div>
                  
                  <div className="flex flex-wrap gap-1.5">
                    {blog.tags.map((tag, index) => (
                      <span
                        key={index}
                        className="px-2 py-0.5 bg-purple-500/10 text-purple-400 rounded text-xs border border-purple-500/20"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Research;

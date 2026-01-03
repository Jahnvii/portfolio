import React from 'react';
import { blogsData } from '../data/mockData';
import { Calendar, Clock } from 'lucide-react';

const Research = () => {
  return (
    <section id="research" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-950/30">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold text-white mb-12">
          Research & Blogs
        </h2>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {blogsData.map((blog) => (
            <div
              key={blog.id}
              className="bg-gray-900/40 border border-gray-800 backdrop-blur-sm rounded-lg p-6 hover:border-gray-700 transition-all duration-300 cursor-pointer"
            >
              <h3 className="text-white text-xl font-semibold mb-3 hover:text-gray-300 transition-colors">
                {blog.title}
              </h3>
              <p className="text-gray-400 text-sm mb-4">
                {blog.excerpt}
              </p>
              
              <div className="flex items-center justify-between flex-wrap gap-4">
                <div className="flex items-center gap-4 text-sm text-gray-500">
                  <div className="flex items-center gap-1.5">
                    <Calendar size={16} />
                    <span>{blog.date}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Clock size={16} />
                    <span>{blog.readTime}</span>
                  </div>
                </div>
                
                <div className="flex flex-wrap gap-2">
                  {blog.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="px-2.5 py-1 bg-gray-800/60 text-gray-400 rounded text-xs border border-gray-700/50"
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
    </section>
  );
};

export default Research;

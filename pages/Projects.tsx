
import React from 'react';
import { PROJECTS, SOCIAL_LINKS } from '../constants';

const Projects: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="text-center mb-16">
        <h1 className="text-4xl font-heading font-bold text-textPrimary mb-4">My Portfolio</h1>
        <p className="text-xl text-textSecondary max-w-2xl mx-auto">
          A collection of projects I've built, ranging from web applications to mobile tools.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {PROJECTS.map((project) => (
          <div 
            key={project.id} 
            className="group bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-100 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
          >
            <div className="relative aspect-video overflow-hidden">
              <img 
                src={project.image} 
                alt={project.title} 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                <div className="flex space-x-4">
                  <a 
                    href={project.link} 
                    className="bg-primary text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-blue-700 transition-colors"
                  >
                    Live Demo
                  </a>
                  <a 
                    href={project.github} 
                    className="bg-white text-secondary px-4 py-2 rounded-lg text-sm font-semibold hover:bg-slate-100 transition-colors"
                  >
                    Code
                  </a>
                </div>
              </div>
            </div>
            <div className="p-8">
              <div className="flex flex-wrap gap-2 mb-4">
                {project.tags.map(tag => (
                  <span key={tag} className="text-xs font-bold uppercase tracking-wider text-primary bg-blue-50 px-2 py-1 rounded">
                    {tag}
                  </span>
                ))}
              </div>
              <h3 className="text-2xl font-heading font-bold text-textPrimary mb-3">{project.title}</h3>
              <p className="text-textSecondary leading-relaxed">
                {project.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Stats / Call to action */}
      <div className="mt-24 bg-secondary rounded-3xl p-12 text-center text-white relative overflow-hidden">
        <div className="relative z-10">
          <h2 className="text-3xl font-heading font-bold mb-6">Need a custom solution for your project?</h2>
          <p className="text-slate-400 text-lg mb-10 max-w-2xl mx-auto">
            I'm currently available for freelance opportunities and long-term collaborations. Let's discuss your ideas.
          </p>
          <a 
            href={`mailto:${SOCIAL_LINKS.email}?subject=Inquiry from Portfolio`} 
            className="inline-block px-10 py-4 bg-accent text-secondary font-bold rounded-xl hover:bg-green-400 transition-colors shadow-lg"
          >
            Get in touch &rarr;
          </a>
        </div>
        {/* Background detail */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>
      </div>
    </div>
  );
};

export default Projects;

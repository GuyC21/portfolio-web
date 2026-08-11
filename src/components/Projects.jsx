import React from 'react';
import { FiGithub, FiExternalLink, FiFileText } from 'react-icons/fi';

const Projects = () => {
  const projects = [
    {
      id: 1,
      title: "History Voyage",
      description: "An interactive geospatial web app mapping over 29,000 historical sites across the Mediterranean, allowing you to explore and understand the heritage of the spot you stand upon.",
      tags: ['React', 'Full-Stack', 'Docker','GeoDjango', 'Django', 'PostGIS', 'Supabase', 'Leaflet',],
      demoLink: 'https://history-voyage.vercel.app/',
      repoLink: 'https://github.com/GuyC21/HistoryVoyage.git',
      caseStudyLink: '#'
    },
    {
      id: 2,
      title: "Sheba Hub",
      description: "A platform connecting Sheba researchers, students, and apprentices to advance clinical research, innovation, and academic and medical career development.",
      tags: ['React','Front-End', '250+ Active Users', 'Healthcare'],
      demoLink: 'https://shebahub.hitheal.org.il/',
      repoLink: '#',
      caseStudyLink: '#'
    },
    {
      id: 3,
      title: "COMING SOON",
      description: "COMING SOON",
      tags: ['Coming Soon'],
      demoLink: '#',
      repoLink: '#',
      caseStudyLink: '#'
    }
  ];

  return (
    <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">THE CORE <span className="text-neon-blue">/</span> PROJECTS</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">Exploring complex problems through scalable technical solutions.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div key={project.id} className="glass-panel p-6 flex flex-col group hover:-translate-y-2 transition-transform duration-300">
              <h3 className="text-xl font-bold text-white group-hover:text-neon-blue transition-colors mb-3">
                {project.title}
              </h3>
              <p className="text-gray-400 text-sm mb-6 flex-grow">
                {project.description}
              </p>
              
              <div className="flex flex-wrap gap-2 mb-6">
                {project.tags.map(tag => (
                  <span key={tag} className="text-xs px-2 py-1 bg-neon-blue/10 text-neon-blue rounded border border-neon-blue/20">
                    {tag}
                  </span>
                ))}
              </div>

              {/* Links Footer - Only render if at least one valid link exists */}
              {/* Links Footer - Only render if at least one valid link exists */}
              {(() => {
                const validLinksCount = 
                  (project.repoLink && project.repoLink !== '#' ? 1 : 0) + 
                  (project.demoLink && project.demoLink !== '#' ? 1 : 0) + 
                  (project.caseStudyLink && project.caseStudyLink !== '#' ? 1 : 0);

                if (validLinksCount === 0) return null;

                return (
                  <div className={`flex items-center mt-auto pt-4 border-t border-white/10 ${validLinksCount === 1 ? 'justify-center' : 'justify-between'}`}>
                    {project.repoLink && project.repoLink !== '#' && (
                      <a href={project.repoLink} className="text-gray-400 hover:text-white transition-colors" title="GitHub Repo">
                        <FiGithub className="w-5 h-5 flex-shrink-0" />
                      </a>
                    )}
                    {project.demoLink && project.demoLink !== '#' && (
                      <a href={project.demoLink} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-neon-blue transition-colors" title="Live Demo">
                        <FiExternalLink className="w-5 h-5 flex-shrink-0" />
                      </a>
                    )}
                    {project.caseStudyLink && project.caseStudyLink !== '#' && (
                      <a href={project.caseStudyLink} className="text-gray-400 hover:text-purple-400 transition-colors" title="Case Study">
                        <FiFileText className="w-5 h-5 flex-shrink-0" />
                      </a>
                    )}
                  </div>
                );
              })()}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;


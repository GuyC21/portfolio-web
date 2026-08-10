import React from 'react';
import { 
  SiReact, SiNextdotjs, SiTailwindcss, SiTypescript, SiHtml5,
  SiNodedotjs, SiExpress, SiPython, SiPostgresql, SiMongodb,
  SiDocker, SiKubernetes, SiGithubactions, SiLinux
} from 'react-icons/si';
import { FaAws } from 'react-icons/fa';

const TechStack = () => {
  const categories = [
    {
      title: "FRONTEND",
      icons: [
        { Icon: SiReact, name: "React" },
        { Icon: SiNextdotjs, name: "Next.js" },
        { Icon: SiTailwindcss, name: "Tailwind CSS" },
        { Icon: SiTypescript, name: "TypeScript" },
        { Icon: SiHtml5, name: "HTML5" }
      ]
    },
    {
      title: "BACKEND",
      icons: [
        { Icon: SiNodedotjs, name: "Node.js" },
        { Icon: SiExpress, name: "Express" },
        { Icon: SiPython, name: "Python" },
        { Icon: SiPostgresql, name: "PostgreSQL" },
        { Icon: SiMongodb, name: "MongoDB" }
      ]
    },
    {
      title: "CLOUD & DEVOPS",
      icons: [
        { Icon: FaAws, name: "AWS" },
        { Icon: SiDocker, name: "Docker" },
        { Icon: SiKubernetes, name: "Kubernetes" },
        { Icon: SiGithubactions, name: "CI/CD" },
        { Icon: SiLinux, name: "Linux" }
      ]
    }
  ];

  return (
    <section id="tech" className="py-20 px-4 sm:px-6 lg:px-8 relative bg-black/50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">THE PROOF <span className="text-neon-blue">/</span> TECH STACK</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">Modern tools for modern problems.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {categories.map((category, idx) => (
            <div key={idx} className="glass-panel p-8 text-center group hover:border-neon-blue/40 transition-colors duration-500">
              <h3 className="text-xl font-bold text-white tracking-widest mb-8 border-b border-white/10 pb-4 inline-block">
                {category.title}
              </h3>
              
              <div className="flex flex-wrap justify-center gap-6">
                {category.icons.map((tech, i) => (
                  <div key={i} className="flex flex-col items-center group/icon">
                    <tech.Icon className="w-12 h-12 text-gray-400 group-hover/icon:text-neon-blue group-hover/icon:glow-icon transition-all duration-300" />
                    <span className="text-xs text-gray-500 mt-2 opacity-0 group-hover/icon:opacity-100 transition-opacity">
                      {tech.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechStack;

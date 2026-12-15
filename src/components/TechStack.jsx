import React from 'react';

const TechStack = () => {
  const categories = [
    {
      title: "FRONTEND",
      skills: ["React", "Vite", "Tailwind CSS", "TypeScript", "HTML5", "JavaScript (ES6+)"]
    },
    {
      title: "BACKEND & DATABASES",
      skills: ["Python", "FastAPI", "Django", "PostgreSQL", "REST APIs", "Supabase"]
    },
    {
      title: "AI & LLM ENGINEERING",
      skills: ["Gemini & OpenAI APIs", "Multimodal Extraction", "Prompt Eval & Regression", "Deterministic Guardrails"]
    },
    {
      title: "CLOUD & DEVOPS",
      skills: ["Docker", "CI/CD Pipelines", "GitHub", "Vercel"]
    }
  ];

  return (
    <section id="tech" className="py-20 px-4 sm:px-6 lg:px-8 relative bg-black/50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
           <span className="text-neon-blue">TECH STACK</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Technologies & tools powering my development workflow.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {categories.map((category, idx) => (
            <div 
              key={idx} 
              className="glass-panel p-8 text-center group hover:border-neon-blue/40 transition-all duration-500 hover:shadow-neon/20 flex flex-col justify-between"
            >
              <div>
                <h3 className="text-lg font-bold text-white tracking-widest mb-8 border-b border-white/10 pb-4 inline-block">
                  {category.title}
                </h3>
                
                <div className="flex flex-wrap justify-center gap-3">
                  {category.skills.map((skill, i) => (
                    <span 
                      key={i} 
                      className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-gray-300 text-sm font-medium hover:bg-neon-blue/10 hover:border-neon-blue hover:text-neon-blue hover:shadow-neon hover:-translate-y-0.5 transition-all duration-300 cursor-default"
                    >
                      {skill}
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

export default TechStack;

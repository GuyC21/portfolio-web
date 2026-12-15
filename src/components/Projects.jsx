import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiGithub, FiExternalLink, FiFileText, FiChevronRight, FiChevronLeft, FiArrowRight } from 'react-icons/fi';

const Projects = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const projects = [
    {
      id: 1,
      title: "BillingStream AI",
      description: "An AI-powered financial automation platform that ingests supplier invoice emails, extracts structured Hebrew billing data via multimodal LLMs with deterministic math & VAT auditing, features a prompt regression & A/B evaluation suite, and syncs validated records into PostgreSQL and an atomic RTL Excel ledger.",
      tags: ['FastAPI', 'React 19', 'Python', 'Gemini & OpenAI', 'Prompt Eval & A/B', 'PostgreSQL', 'Supabase Auth', 'Docker'],
      demoLink: 'https://billing-stream.vercel.app/login',
      repoLink: 'https://github.com/GuyC21/mailToExcelAutomation',
      centerHeroCollage: true,
      collage: [
        '/billingstream_dashboard.png',
        '/billingstream_prompts.png',
        '/billingstream_review.png'
      ]
    },
    {
      id: 2,
      title: "History Voyage",
      description: "An interactive geospatial web app mapping over 29,000 historical sites across the Mediterranean, allowing you to explore and understand the heritage of the spot you stand upon.",
      tags: ['React', 'Full-Stack', 'Docker', 'GeoDjango', 'Django', 'PostGIS', 'Supabase', 'Leaflet'],
      demoLink: 'https://history-voyage.vercel.app/',
      repoLink: 'https://github.com/GuyC21/HistoryVoyage.git',
      collage: [
        '/history_voyage_landing.png',
        '/history_voyage_map.png',
        '/history_voyage_detail.png'
      ]
    },
    {
      id: 3,
      title: "Sheba Hub (A part of the Front End team)",
      description: "A platform connecting Sheba researchers, students, and apprentices to advance clinical research, innovation, and academic and medical career development.",
      tags: ['React', 'Front-End', '250+ Active Users', 'Healthcare'],
      demoLink: 'https://shebahub.hitheal.org.il/',
      repoLink: '#',
      caseStudyLink: '#',
      proprietary: true
    }
  ];

  const activeProject = projects[activeIndex];

  const nextProject = () => {
    setActiveIndex((prev) => (prev + 1) % projects.length);
  };

  const prevProject = () => {
    setActiveIndex((prev) => (prev - 1 + projects.length) % projects.length);
  };

  return (
    <section id="projects" className="min-h-screen pt-28 pb-20 px-4 sm:px-6 lg:px-8 relative flex flex-col items-center">
      
      {/* Subtle Header */}
      <div className="text-center mb-8 w-full max-w-6xl">
        <h2 className="text-xl md:text-2xl font-bold text-white tracking-wide">
          Projects <span className="text-gray-500 font-normal mx-2">—</span> <span className="text-neon-blue font-light">Guy Cohen</span>
        </h2>
      </div>

      {/* Main Showcase Container */}
      <div className="w-full max-w-6xl relative">
        
        {/* Image Display */}
        <div className="relative w-full aspect-[16/9] md:aspect-[21/9] rounded-2xl overflow-hidden shadow-[0_0_50px_rgba(0,255,255,0.05)] border border-white/10 bg-[#0a0a0a] group">
          <AnimatePresence mode="wait">
            {activeProject.proprietary ? (
              <motion.div
                key={`prop-${activeProject.id}`}
                initial={{ opacity: 0, scale: 1.02 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
                className="absolute inset-0 w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#1a1025] via-[#0a0a0a] to-[#0a1526]"
              >
                {/* Abstract Dot Matrix Background */}
                <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '32px 32px' }}></div>
                
                {/* Typographic Poster Content */}
                <div className="relative z-10 flex flex-col items-center justify-center space-y-4 px-4 text-center">
                  <h3 className="text-7xl md:text-8xl lg:text-[10rem] font-black text-transparent bg-clip-text bg-gradient-to-b from-white to-white/10 tracking-tighter leading-none">
                    250<span className="text-purple-500">+</span>
                  </h3>
                  <p className="text-lg md:text-2xl font-mono text-purple-400 tracking-[0.3em] uppercase">Users</p>
                  
                  <div className="mt-8 flex flex-col items-center space-y-6">
                    <div className="px-4 py-1.5 rounded-full bg-white/5 border border-white/10">
                      <p className="text-xs font-mono text-gray-300 tracking-widest uppercase">
                        Role <span className="text-purple-400 mx-2">|</span> Frontend Team Member
                      </p>
                    </div>

                  </div>
                </div>

                {/* Proprietary Disclaimer */}
                <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-max max-w-[90%]">
                  <p className="text-[10px] md:text-xs font-mono text-gray-400 tracking-widest bg-black/80 px-4 py-2 rounded-full border border-white/10 backdrop-blur-md text-center">
                    VISUAL INTERFACE HIDDEN DUE TO PROPRIETARY RESTRICTIONS
                  </p>
                </div>
              </motion.div>
            ) : activeProject.collage ? (
              <motion.div
                key={`collage-${activeProject.id}`}
                initial={{ opacity: 0, scale: 1.02 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
                className="absolute inset-0 w-full h-full bg-[#0b0f19] overflow-hidden"
              >
                {/* Blurred Background (Primary) */}
                <div className="absolute inset-0 w-full h-full opacity-40 blur-md scale-110">
                   <img src={activeProject.collage[0]} className="w-full h-full object-cover" alt={`${activeProject.title} Background`} />
                </div>
                
                {/* Overlapping Floating Screenshots */}
                {activeProject.centerHeroCollage ? (
                  <div className="absolute inset-0 flex items-center justify-center p-4">
                    {/* Left Wing (Prompts Management) */}
                    <motion.div
                      initial={{ x: -40, opacity: 0, rotate: -3.5 }}
                      animate={{ x: 0, opacity: 1, rotate: -3.5 }}
                      transition={{ delay: 0.2, duration: 0.6, ease: "easeOut" }}
                      className="absolute left-[-4%] md:left-[1.5%] top-[19%] md:top-[17%] w-[52%] md:w-[44%] aspect-video rounded-xl overflow-hidden border border-white/15 shadow-[0_20px_50px_rgba(0,0,0,0.65)] z-10 opacity-90 group-hover:opacity-100 transition-opacity duration-500"
                    >
                      <img src={activeProject.collage[1]} className="w-full h-full object-cover object-top" alt={`${activeProject.title} Prompts View`} />
                    </motion.div>

                    {/* Right Wing (Valid Invoice Review) */}
                    <motion.div
                      initial={{ x: 40, opacity: 0, rotate: 3.5 }}
                      animate={{ x: 0, opacity: 1, rotate: 3.5 }}
                      transition={{ delay: 0.25, duration: 0.6, ease: "easeOut" }}
                      className="absolute right-[-4%] md:right-[1.5%] top-[19%] md:top-[17%] w-[52%] md:w-[44%] aspect-video rounded-xl overflow-hidden border border-white/15 shadow-[0_20px_50px_rgba(0,0,0,0.65)] z-20 opacity-90 group-hover:opacity-100 transition-opacity duration-500"
                    >
                      <img src={activeProject.collage[2]} className="w-full h-full object-cover object-top" alt={`${activeProject.title} Review View`} />
                    </motion.div>

                    {/* Center Foreground Hero (Financial Dashboard) */}
                    <motion.div
                      initial={{ y: 25, scale: 0.96, opacity: 0 }}
                      animate={{ y: 0, scale: 1, opacity: 1 }}
                      transition={{ delay: 0.35, duration: 0.6, ease: "easeOut" }}
                      className="absolute inset-x-0 mx-auto top-[8%] md:top-[7%] w-[74%] md:w-[54%] aspect-video rounded-xl overflow-hidden border border-neon-blue/30 shadow-[0_25px_70px_rgba(0,0,0,0.9),0_0_30px_rgba(0,240,255,0.12)] z-30"
                    >
                      <img src={activeProject.collage[0]} className="w-full h-full object-cover object-top" alt={`${activeProject.title} Main Dashboard`} />
                    </motion.div>
                  </div>
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center p-4">
                    
                    {/* Top Left (Detail / Secondary Feature) */}
                    <motion.div 
                      initial={{ x: -40, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: 0.2, duration: 0.6, ease: "easeOut" }}
                      className="absolute left-[2%] md:left-[5%] top-[10%] w-[45%] md:w-[35%] h-[85%] rounded-xl overflow-hidden border border-white/10 shadow-[20px_20px_60px_rgba(0,0,0,0.5)] rotate-[-1deg] z-10"
                    >
                      <img src={activeProject.collage[2]} className="w-full h-full object-cover object-top" alt={`${activeProject.title} Detail View`} />
                    </motion.div>

                    {/* Center/Top focus (Primary Overview) */}
                    <motion.div 
                      initial={{ y: -30, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ delay: 0.3, duration: 0.6, ease: "easeOut" }}
                      className="absolute right-[5%] md:right-[15%] top-[5%] w-[60%] md:w-[50%] aspect-video rounded-xl overflow-hidden border border-white/10 shadow-[0_20px_60px_rgba(0,0,0,0.5)] rotate-[2deg] z-20"
                    >
                      <img src={activeProject.collage[0]} className="w-full h-full object-cover object-top" alt={`${activeProject.title} Primary View`} />
                    </motion.div>
                    
                    {/* Bottom Right (Foreground Feature) */}
                    <motion.div 
                      initial={{ y: 50, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ delay: 0.4, duration: 0.6, ease: "easeOut" }}
                      className="absolute right-[-5%] md:right-[-10%] bottom-[-5%] md:bottom-[-10%] w-[70%] md:w-[60%] aspect-video rounded-xl overflow-hidden border border-white/10 shadow-[0_20px_60px_rgba(0,0,0,0.8)] rotate-[-2deg] z-30"
                    >
                      <img src={activeProject.collage[1]} className="w-full h-full object-cover" alt={`${activeProject.title} Feature View`} />
                    </motion.div>

                  </div>
                )}
              </motion.div>
            ) : (
              <motion.img
                key={activeProject.id}
                src={activeProject.image}
                alt={activeProject.title}
                initial={{ opacity: 0, scale: 1.02 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
                className="absolute inset-0 w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity duration-500"
              />
            )}
          </AnimatePresence>
          
          {/* Vignette / Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent opacity-80 z-40 pointer-events-none" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(0,0,0,0.4)_100%)] z-40 pointer-events-none" />

          {/* Nav Arrows (visible on hover) */}
          <button onClick={prevProject} className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/50 border border-white/10 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-neon-blue/20 z-50">
            <FiChevronLeft size={24} />
          </button>
          <button onClick={nextProject} className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/50 border border-white/10 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-neon-blue/20 z-50">
            <FiChevronRight size={24} />
          </button>
        </div>

        {/* Carousel Indicators */}
        <div className="flex justify-center mt-6 space-x-2">
          {projects.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setActiveIndex(idx)}
              className={`h-1 rounded-full transition-all duration-300 ${idx === activeIndex ? 'w-12 bg-neon-blue shadow-[0_0_10px_rgba(0,255,255,0.5)]' : 'w-4 bg-white/20 hover:bg-white/40'}`}
              aria-label={`Go to project ${idx + 1}`}
            />
          ))}
        </div>

        {/* Project Details */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          
          {/* Left Details */}
          <div className="lg:col-span-8 flex flex-col space-y-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={`info-${activeProject.id}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="space-y-4"
              >
                <h1 className="text-3xl md:text-4xl font-bold text-white">{activeProject.title}</h1>
                <p className="text-gray-400 text-lg leading-relaxed max-w-3xl">
                  {activeProject.description}
                </p>
                <div className="flex flex-wrap gap-2 pt-2">
                  {activeProject.tags.map(tag => (
                    <span key={tag} className="text-xs font-mono px-3 py-1 bg-white/5 text-gray-300 rounded-full border border-white/10">
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right Details (Author & Links) */}
          <div className="lg:col-span-4 flex flex-col justify-start lg:border-l border-white/10 lg:pl-8 space-y-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={`links-${activeProject.id}`}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.3, delay: 0.1 }}
                className="flex flex-col h-full justify-start space-y-8"
              >
                {/* Author Info */}
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 rounded-full overflow-hidden border border-white/20 flex-shrink-0">
                    <img src="/portfolioIMG.jfif" alt="Guy Cohen" className="w-full h-full object-cover saturate-50" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-400 font-light">Developed by</p>
                    <p className="text-base font-medium text-white">Guy Cohen</p>
                  </div>
                </div>

                {/* Links */}
                <div className="flex flex-col space-y-4">
                  {activeProject.demoLink && activeProject.demoLink !== '#' && (
                    <a href={activeProject.demoLink} target="_blank" rel="noopener noreferrer" className="flex items-center space-x-2 text-neon-blue hover:text-white transition-colors group w-fit">
                      <span className="font-medium">View Live Project</span>
                      <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
                    </a>
                  )}
                  
                  {activeProject.repoLink && activeProject.repoLink !== '#' && (
                    <a href={activeProject.repoLink} target="_blank" rel="noopener noreferrer" className="flex items-center space-x-2 text-gray-400 hover:text-white transition-colors group w-fit">
                      <FiGithub className="w-4 h-4" />
                      <span className="font-medium text-sm">View Source Code</span>
                    </a>
                  )}

                  {activeProject.caseStudyLink && activeProject.caseStudyLink !== '#' && (
                    <a href={activeProject.caseStudyLink} className="flex items-center space-x-2 text-gray-400 hover:text-white transition-colors group w-fit">
                      <FiFileText className="w-4 h-4" />
                      <span className="font-medium text-sm">Read Case Study</span>
                    </a>
                  )}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Projects;

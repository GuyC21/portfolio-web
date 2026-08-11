import React from 'react';
import { FiLock, FiDownload, FiMail, FiPhone, FiLinkedin, FiGithub, FiGlobe } from 'react-icons/fi';

const AboutContact = () => {
  return (
    <section id="about" className="py-24 px-4 sm:px-6 lg:px-8 relative bg-transparent">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
          
          {/* Left Sidebar - Sticky */}
          <div className="lg:col-span-4 space-y-8 relative">
            <div className="lg:sticky lg:top-32">
              {/* Profile Image with cinematic vignette */}
              <div className="relative w-48 h-48 md:w-64 md:h-64 rounded-full flex items-center justify-center overflow-hidden border border-white/10 shadow-2xl bg-[#0b0f19] mb-8 mx-auto lg:mx-0">
                <img 
                  src="/portfolioIMG.jfif" 
                  alt="Guy Cohen" 
                  className="w-full h-full object-cover opacity-90 saturate-50 contrast-125" 
                />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_40%,#0b0f19_90%)]"></div>
              </div>

              {/* Location */}
              <div className="flex flex-col items-center lg:items-start space-y-6">
                <div className="flex items-center space-x-3 text-gray-300">
                  <FiGlobe className="w-5 h-5 text-gray-300 flex-shrink-0" />
                  <span className="font-mono text-sm">Tel Aviv, Israel (GMT+3)</span>
                </div>
                
                {/* Languages */}
                <div className="flex space-x-3">
                  <span className="px-4 py-1.5 rounded-full border border-white/10 text-xs font-mono text-gray-300 bg-white/5 hover:bg-white/10 transition-colors cursor-default">English</span>
                  <span className="px-4 py-1.5 rounded-full border border-white/10 text-xs font-mono text-gray-300 bg-white/5 hover:bg-white/10 transition-colors cursor-default">Hebrew</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Content Area */}
          <div className="lg:col-span-8">
            
            {/* Header Area */}
            <div className="mb-12 text-center lg:text-left">
              <h1 className="text-5xl md:text-6xl font-bold text-white mb-2 tracking-tight">Guy Cohen</h1>
              <h2 className="text-xl md:text-2xl text-gray-400 font-light mb-8">Fullstack Developer</h2>
              
              {/* Contact Pills */}
              <div className="flex flex-wrap justify-center lg:justify-start gap-4">
                <a href="https://github.com/GuyC21" target="_blank" rel="noopener noreferrer" className="flex items-center space-x-2 px-5 py-2.5 rounded-full border border-white/10 text-sm font-medium text-gray-300 hover:bg-white/5 hover:text-white transition-all">
                  <FiGithub className="w-5 h-5 flex-shrink-0" /> <span>GitHub</span>
                </a>
                <a href="https://linkedin.com/in/yourprofile" target="_blank" rel="noopener noreferrer" className="flex items-center space-x-2 px-5 py-2.5 rounded-full border border-white/10 text-sm font-medium text-gray-300 hover:bg-[#0077B5]/10 hover:border-[#0077B5]/50 hover:text-[#0077B5] transition-all">
                  <FiLinkedin className="w-5 h-5 flex-shrink-0" /> <span>LinkedIn</span>
                </a>
                <a href="mailto:your.email@example.com" className="flex items-center space-x-2 px-5 py-2.5 rounded-full border border-white/10 text-sm font-medium text-gray-300 hover:bg-neon-blue/10 hover:border-neon-blue/50 hover:text-neon-blue transition-all">
                  <FiMail className="w-5 h-5 flex-shrink-0 text-gray-300" /> <span>Email</span>
                </a>
                <a href="/path-to-resume.pdf" download className="flex items-center space-x-2 px-5 py-2.5 rounded-full border border-white/10 text-sm font-medium text-gray-300 hover:bg-white/10 hover:text-white transition-all ml-0 lg:ml-2">
                  <FiDownload className="w-5 h-5 flex-shrink-0 text-gray-300" /> <span>Resume</span>
                </a>
              </div>
            </div>

            {/* Bio */}
            <div className="prose prose-invert max-w-none mb-20">
              <p className="text-gray-300 text-lg leading-relaxed font-light">
                Guy is a Tel Aviv-based fullstack developer with a passion for transforming complex technical challenges into scalable, elegant software solutions. His work spans high-performance web applications, interactive user interfaces, and robust backend architectures.
              </p>
            </div>

            {/* Work Experience Section */}
            <div>
              <h3 className="text-4xl font-bold text-white mb-12 tracking-tight">Work Experience</h3>
              
              <div className="space-y-16">
                
                {/* Filler Role 1 */}
                <div className="relative border-l border-white/10 pl-8 pb-4 group hover:border-white/30 transition-colors duration-300">
                  <div className="absolute w-3 h-3 bg-neon-blue rounded-full -left-[6.5px] top-2 shadow-[0_0_10px_rgba(0,255,255,0.5)] group-hover:scale-125 transition-transform duration-300"></div>
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between mb-2">
                    <h4 className="text-2xl font-bold text-white">TechCorp Inc.</h4>
                    <span className="text-sm text-gray-500 font-mono mt-1 sm:mt-0 bg-white/5 px-3 py-1 rounded-full">2023 - Present</span>
                  </div>
                  <h5 className="text-neon-blue font-medium mb-6 text-lg">Senior Fullstack Developer</h5>
                  <ul className="list-disc list-inside text-gray-400 space-y-3 text-base leading-relaxed">
                    <li>Architected and deployed scalable REST APIs serving 10,000+ daily active users.</li>
                    <li>Redesigned the core React dashboard, improving load times by 30% and user retention by 15%.</li>
                    <li>Mentored junior developers and implemented rigorous CI/CD pipelines.</li>
                  </ul>
                </div>

                {/* Filler Role 2 */}
                <div className="relative border-l border-white/10 pl-8 pb-4 group hover:border-white/30 transition-colors duration-300">
                  <div className="absolute w-3 h-3 bg-gray-600 rounded-full -left-[6.5px] top-2 group-hover:bg-white/50 transition-colors duration-300"></div>
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between mb-2">
                    <h4 className="text-2xl font-bold text-white">StartupXYZ</h4>
                    <span className="text-sm text-gray-500 font-mono mt-1 sm:mt-0 bg-white/5 px-3 py-1 rounded-full">2021 - 2023</span>
                  </div>
                  <h5 className="text-gray-300 font-medium mb-6 text-lg">Frontend Engineer</h5>
                  <ul className="list-disc list-inside text-gray-400 space-y-3 text-base leading-relaxed">
                    <li>Developed responsive, pixel-perfect UI components using React and Tailwind CSS.</li>
                    <li>Integrated real-time WebSockets for live data monitoring dashboards.</li>
                  </ul>
                </div>

                {/* Military Experience */}
                <div className="relative border-l border-purple-500/30 pl-8 group hover:border-purple-500/50 transition-colors duration-300">
                  <div className="absolute w-3 h-3 bg-purple-500 rounded-full -left-[6.5px] top-2 shadow-[0_0_10px_rgba(168,85,247,0.5)] group-hover:scale-125 transition-transform duration-300"></div>
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between mb-2">
                    <div className="flex items-center space-x-3">
                      <h4 className="text-2xl font-bold text-white">Defense Sector</h4>
                      <FiLock className="w-5 h-5 text-gray-300 flex-shrink-0" />
                    </div>
                    <span className="text-sm text-purple-400/50 font-mono mt-1 sm:mt-0 bg-purple-500/10 px-3 py-1 rounded-full border border-purple-500/20">2018 - 2021</span>
                  </div>
                  <h5 className="text-purple-400 font-medium mb-6 text-lg">Technical Role</h5>
                  <div className="bg-purple-900/10 border border-purple-500/20 rounded-lg p-5">
                    <p className="text-gray-400 text-base leading-relaxed italic">
                      Discretion maintained. Technical experience details provided upon request during the interview process.
                    </p>
                  </div>
                </div>

              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutContact;

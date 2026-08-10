import React from 'react';
import { FiLock, FiDownload, FiMail, FiPhone, FiLinkedin, FiGithub } from 'react-icons/fi';

const AboutContact = () => {
  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">THE PROFESSIONAL PIVOT <span className="text-neon-blue">/</span> ABOUT & CONTACT</h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          
          {/* Left Column (About) */}
          <div className="glass-panel p-8 flex flex-col items-center text-center">
            <div className="w-32 h-32 rounded-full border-2 border-neon-blue/50 p-1 mb-6">
              <div className="w-full h-full rounded-full bg-surface flex items-center justify-center overflow-hidden">
                <img src="/portfolioIMG.jfif" alt="Profile" className="w-full h-full object-cover" />
              </div>
            </div>
            <p className="text-gray-300 mb-8 leading-relaxed">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer nec odio. Praesent libero. Sed cursus ante dapibus diam. Sed nisi. Nulla quis sem at nibh elementum imperdiet.
            </p>
            <a href="/path-to-resume.pdf" download className="btn-outline w-full flex items-center justify-center space-x-2">
              <FiDownload />
              <span>DOWNLOAD RESUME</span>
            </a>
          </div>

          {/* Middle Column (Contact Details) */}
          <div className="glass-panel p-8 lg:col-span-1 flex flex-col justify-center items-center text-center h-full">
            <h3 className="text-xl font-bold text-white mb-8">GET IN TOUCH</h3>
            
            <div className="space-y-4 w-full">
              <a href="mailto:your.email@example.com" className="flex items-center space-x-4 text-gray-300 hover:text-neon-blue transition-colors group p-4 rounded-lg bg-white/5 hover:bg-white/10 border border-white/5 hover:border-neon-blue/30 w-full">
                <FiMail className="text-2xl group-hover:scale-110 transition-transform text-neon-blue" />
                <span className="font-mono text-sm tracking-wide">Email Me</span>
              </a>
              
              <a href="tel:+1234567890" className="flex items-center space-x-4 text-gray-300 hover:text-neon-blue transition-colors group p-4 rounded-lg bg-white/5 hover:bg-white/10 border border-white/5 hover:border-neon-blue/30 w-full">
                <FiPhone className="text-2xl group-hover:scale-110 transition-transform text-neon-blue" />
                <span className="font-mono text-sm tracking-wide">Call Me</span>
              </a>
            </div>

            <div className="flex space-x-6 mt-10 pt-8 border-t border-white/10 w-full justify-center">
              <a href="https://linkedin.com/in/yourprofile" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-[#0077b5] transition-colors p-3 rounded-full hover:bg-white/10">
                <FiLinkedin className="text-3xl" />
              </a>
              <a href="https://github.com/yourusername" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors p-3 rounded-full hover:bg-white/10">
                <FiGithub className="text-3xl" />
              </a>
            </div>
          </div>

          {/* Right Column (Military Experience) */}
          <div className="glass-panel p-8 border-purple-500/30 bg-purple-900/10 h-full">
            <div className="flex items-center space-x-3 mb-6 border-b border-purple-500/20 pb-4">
              <FiLock className="text-purple-400 text-2xl" />
              <h3 className="text-lg font-bold text-white tracking-wider">DEFENSE SECTOR EXPERIENCE</h3>
            </div>
            <p className="text-gray-300 font-mono text-sm leading-relaxed border-l-2 border-purple-500/50 pl-4">
              Discretion maintained. Technical experience details provided upon request during interview process.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
};

export default AboutContact;

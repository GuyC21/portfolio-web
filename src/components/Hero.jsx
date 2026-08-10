import React from 'react';

const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center pt-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        
        {/* Text Content */}
        <div className="order-2 md:order-1 flex flex-col space-y-6 text-center md:text-left">
          <h2 className="text-neon-blue font-mono tracking-widest uppercase text-sm">Welcome to my portfolio</h2>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-white leading-tight">
            FULLSTACK DEVELOPER <br />
          </h1>
          <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto md:mx-0">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center md:justify-start space-y-4 sm:space-y-0 sm:space-x-6 pt-4">
            <a href="#projects" className="btn-primary w-full sm:w-auto text-center">
              EXPLORE PROJECTS
            </a>
            <a href="#contact" className="btn-outline w-full sm:w-auto text-center">
              CONTACT ME
            </a>
          </div>
        </div>

        {/* Visual / Avatar Section */}
        <div className="order-1 md:order-2 flex justify-center items-center relative h-[300px] md:h-[500px]">
          
          {/* Ambient Background Glow */}
          <div className="absolute w-[300px] h-[300px] md:w-[500px] md:h-[500px] bg-neon-blue/10 rounded-full blur-[100px] pointer-events-none" />

          {/* Floating Tech Accents */}
          <div className="absolute w-full h-full pointer-events-none hidden md:block">
            <span className="absolute top-[15%] left-[10%] text-neon-blue/40 text-sm font-mono animate-pulse">+</span>
            <span className="absolute bottom-[20%] right-[10%] text-purple-500/40 text-sm font-mono animate-pulse delay-75">+</span>
            <div className="absolute top-[25%] right-[15%] w-1.5 h-1.5 bg-white/20 rounded-full"></div>
            <div className="absolute bottom-[15%] left-[20%] w-2 h-2 bg-neon-blue/20 rounded-full"></div>
            {/* Subtle tech lines */}
            <div className="absolute top-[45%] -left-[5%] w-8 h-[1px] bg-gradient-to-r from-transparent to-white/20"></div>
            <div className="absolute top-[60%] -right-[5%] w-12 h-[1px] bg-gradient-to-l from-transparent to-white/20"></div>
          </div>

          {/* Orbital Network Effect */}
          <div className="absolute w-[220px] h-[220px] md:w-[280px] md:h-[280px] rounded-full border border-neon-blue/20 animate-[spin_10s_linear_infinite]" />
          <div className="absolute w-[250px] h-[250px] md:w-[320px] md:h-[320px] rounded-full border border-purple-500/20 animate-[spin_15s_linear_infinite_reverse]" />
          
          {/* Avatar */}
          <div className="relative z-10 w-48 h-48 md:w-64 md:h-64 rounded-full flex items-center justify-center overflow-hidden border border-white/10 shadow-2xl bg-[#0b0f19]">
            <img 
              src="/portfolioIMG.jfif" 
              alt="Profile" 
              className="w-full h-full object-cover opacity-90 saturate-50 contrast-125" 
            />
            {/* Heavy cinematic vignette */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_40%,#0b0f19_90%)]"></div>
          </div>
        </div>
        
      </div>
    </section>
  );
};

export default Hero;

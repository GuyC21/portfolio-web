import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Projects from './components/Projects';
import TechStack from './components/TechStack';
import AboutContact from './components/AboutContact';

function App() {
  return (
    <div className="min-h-screen bg-background text-gray-200 font-sans selection:bg-neon-blue selection:text-black">
      {/* Background Decorative Elements */}
      <div className="fixed inset-0 z-[-1] overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-neon-blue/5 blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-purple-500/5 blur-[120px]" />
      </div>

      <Navbar />
      
      <main>
        <Hero />
        <Projects />
        <TechStack />
        <AboutContact />
      </main>

      <footer className="py-8 text-center border-t border-white/5 mt-20">
        <p className="text-gray-500 text-sm">
          &copy; {new Date().getFullYear()} JD.DEV. Crafted with React & Tailwind CSS.
        </p>
      </footer>
    </div>
  );
}

export default App;

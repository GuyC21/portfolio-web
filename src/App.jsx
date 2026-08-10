import React from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Projects from './components/Projects';
import TechStack from './components/TechStack';
import AboutContact from './components/AboutContact';

const pageVariants = {
  initial: { opacity: 0, y: 20 },
  in: { opacity: 1, y: 0 },
  out: { opacity: 0, y: -20 },
};

const pageTransition = {
  type: 'tween',
  ease: 'easeInOut',
  duration: 0.4,
};

function App() {
  const location = useLocation();

  return (
    <div className="min-h-screen bg-background text-gray-200 font-sans selection:bg-neon-blue selection:text-black">
      {/* Background Decorative Elements */}
      <div className="fixed inset-0 z-[-1] overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-neon-blue/5 blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-purple-500/5 blur-[120px]" />
      </div>

      <Navbar />
      
      <main>
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={
              <motion.div initial="initial" animate="in" exit="out" variants={pageVariants} transition={pageTransition}>
                <Hero />
                <Projects />
                <TechStack />
              </motion.div>
            } />
            <Route path="/about" element={
              <motion.div initial="initial" animate="in" exit="out" variants={pageVariants} transition={pageTransition}>
                <AboutContact />
              </motion.div>
            } />
          </Routes>
        </AnimatePresence>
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

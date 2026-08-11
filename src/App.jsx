import React, { useLayoutEffect, useEffect } from 'react';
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

// Offset for fixed navbar (64px for h-16 + 16px extra padding = 80px)
const NAVBAR_OFFSET = 80;

function scrollToTarget(id, behavior = 'auto') {
  const element = document.getElementById(id);
  if (element) {
    const top = element.getBoundingClientRect().top + window.scrollY - NAVBAR_OFFSET;
    window.scrollTo({ top, behavior });
  }
}

// Wrapper for the Home Page to handle perfect scrolling
function HomeRoute() {
  const location = useLocation();

  // useLayoutEffect runs synchronously before the browser paints the fade-in
  useLayoutEffect(() => {
    if (location.hash) {
      const id = location.hash.replace('#', '');
      scrollToTarget(id, 'auto');
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Handle smooth scroll for same-page navigation
  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace('#', '');
      scrollToTarget(id, 'smooth');
    } else if (location.pathname === '/') {
       window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [location]);

  return (
    <>
      <Hero />
      <Projects />
      <TechStack />
    </>
  );
}

// Wrapper for the About Page to handle perfect scrolling
function AboutRoute() {
  useLayoutEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  return <AboutContact />;
}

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
                <HomeRoute />
              </motion.div>
            } />
            <Route path="/about" element={
              <motion.div initial="initial" animate="in" exit="out" variants={pageVariants} transition={pageTransition}>
                <AboutRoute />
              </motion.div>
            } />
          </Routes>
        </AnimatePresence>
      </main>

      <footer className="py-8 px-4 text-center border-t border-white/5 mt-20">
        <p className="text-gray-500 text-sm mb-2">
          &copy; {new Date().getFullYear()} Guy Cohen. Crafted with React & Tailwind CSS.
        </p>
        <p className="text-gray-600 text-xs max-w-2xl mx-auto">
          PostgreSQL is a registered trademark of the PostgreSQL Community Association of Canada, and used with their permission.
        </p>
      </footer>
    </div>
  );
}

export default App;

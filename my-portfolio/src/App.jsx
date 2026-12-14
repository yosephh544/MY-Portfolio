import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import { ThemeProvider } from './context/ThemeContext';
import { Navbar } from './components/NavBar';
import { Hero } from './components/Hero';
import { Projects } from './components/Projects';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Experience } from './components/Experience';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { BackToTop } from './components/BackToTop';
import { CvModal } from './components/CvModal';

export default function App() {
  const [isCvOpen, setIsCvOpen] = useState(false);

  return (
    <ThemeProvider>
      <MotionConfig reducedMotion="user">
        <div className="min-h-screen bg-paper text-ink">
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:text-paper"
          >
            Skip to content
          </a>

          <Navbar onOpenCv={() => setIsCvOpen(true)} />

          <main id="main">
            <Hero onOpenCv={() => setIsCvOpen(true)} />
            <Projects />
            <About />
            <Skills />
            <Experience />
            <Contact onOpenCv={() => setIsCvOpen(true)} />
          </main>

          <Footer />
          <BackToTop />
          <CvModal isOpen={isCvOpen} onClose={() => setIsCvOpen(false)} />
        </div>
      </MotionConfig>
    </ThemeProvider>
  );
}

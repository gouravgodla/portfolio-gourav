import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Education from './components/Education';
import Certificates from './components/Certificates';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ThemeSwitcher from './components/ThemeSwitcher';
import Cursor from './components/Cursor';

function App() {
  return (
    <div className="relative isolate bg-background text-text-primary font-sans leading-relaxed selection:bg-primary/50 selection:text-white">
      <Cursor />
      <div 
        aria-hidden="true" 
        className="fixed top-0 left-0 w-full h-screen bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(var(--color-primary),0.15),transparent_50%)] -z-10" 
      />
      <Header />
      <main className="container mx-auto px-6 md:px-12">
        <Hero />
        <Projects />
        <Skills />
        <Education />
        <Certificates />
        <Contact />
      </main>
      <Footer />
      <ThemeSwitcher />
    </div>
  );
}

export default App;
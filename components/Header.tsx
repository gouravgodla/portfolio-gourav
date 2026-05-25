import React, { useState, useEffect } from 'react';
import { PERSONAL_INFO } from '../constants';
import { ArrowUpIcon, MenuIcon, CloseIcon } from './icons';

const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isMenuOpen]);

  useEffect(() => {
    const sections = document.querySelectorAll('section[id]');
    
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setActiveLink(`#${entry.target.id}`);
        }
      });
    }, { 
      rootMargin: '-50% 0px -50% 0px',
      threshold: 0
    });

    sections.forEach(section => {
      if (section) observer.observe(section);
    });

    return () => {
      sections.forEach(section => {
        if (section) observer.unobserve(section);
      });
    };
  }, []);

  const navLinks = [
    { href: '#home', label: 'Home' },
    { href: '#projects', label: 'Projects' },
    { href: '#skills', label: 'Skills' },
    { href: '#education', label: 'Education' },
    { href: '#certificates', label: 'Certificates' },
    { href: '#contact', label: 'Contact' },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetElement = document.querySelector(href);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth' });
      setActiveLink(href);
    }
    setIsMenuOpen(false);
  };
  
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ease-in-out ${
          scrolled || isMenuOpen ? 'bg-background/80 backdrop-blur-lg shadow-xl' : 'bg-transparent'
        }`}
      >
        <div className="container mx-auto px-6 md:px-12 flex justify-end md:justify-center items-center h-20">
          <nav className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className={`relative group text-xl transition-colors duration-300 ${activeLink === link.href ? 'text-primary' : 'text-text-secondary hover:text-primary'}`}
              >
                {link.label}
                <span className={`absolute bottom-[-4px] left-0 w-full h-[2px] bg-primary transform transition-transform duration-300 ease-out origin-left ${activeLink === link.href ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`}></span>
              </a>
            ))}
             <a
              href="/resume.pdf" // Placeholder for resume file
              target="_blank"
              rel="noopener noreferrer"
              className="relative inline-block p-[2px] rounded-lg ml-4 group"
            >
              <div 
                className="absolute inset-0 bg-gradient-to-r from-primary via-text-accent to-primary rounded-lg animate-background-pan" 
                style={{ backgroundSize: '200%' }}
              ></div>
              <div className="relative bg-background rounded-md px-5 py-2 text-text-primary group-hover:bg-transparent transition-all duration-300">
                Resume
              </div>
            </a>
          </nav>
          <button
            className="md:hidden text-text-primary z-50"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <CloseIcon className="w-7 h-7" /> : <MenuIcon className="w-7 h-7" />}
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 z-40 bg-background/95 backdrop-blur-md transition-opacity duration-300 ease-in-out md:hidden ${
          isMenuOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
      >
        <nav className="flex flex-col items-center justify-center h-full space-y-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className={`text-4xl transition-colors duration-300 ${activeLink === link.href ? 'text-primary' : 'text-text-primary hover:text-primary'}`}
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>

      <button
        onClick={scrollToTop}
        aria-label="Scroll to top"
        className={`fixed bottom-6 right-6 z-50 bg-primary text-white rounded-full p-3 shadow-lg hover:bg-primary/80 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background transition-all duration-300 ease-in-out transform ${
          scrolled && !isMenuOpen ? 'scale-100 opacity-100' : 'scale-0 opacity-0'
        }`}
      >
        <ArrowUpIcon className="w-6 h-6" />
      </button>
    </>
  );
};

export default Header;
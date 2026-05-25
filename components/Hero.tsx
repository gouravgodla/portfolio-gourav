import React from 'react';
import { PERSONAL_INFO } from '../constants';
import { GithubIcon, LinkedinIcon, MailIcon } from './icons';

const Hero: React.FC = () => {
  const socialLinks = [
    {
      href: PERSONAL_INFO.github,
      icon: <GithubIcon className="w-6 h-6" />,
      label: 'GitHub',
    },
    {
      href: PERSONAL_INFO.linkedin,
      icon: <LinkedinIcon className="w-6 h-6" />,
      label: 'LinkedIn',
    },
    {
      href: `mailto:${PERSONAL_INFO.email}`,
      icon: <MailIcon className="w-6 h-6" />,
      label: 'Email',
    },
  ];

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative py-20">
      <div className="absolute inset-0 bg-gradient-to-br from-card via-card/50 to-background animate-background-pan"></div>
      <div className="relative z-10 text-center px-4">
        <h1 className="text-5xl sm:text-6xl md:text-8xl lg:text-9xl font-display font-black tracking-tighter mb-4 text-transparent bg-clip-text bg-gradient-to-r from-text-accent via-primary to-primary/80 animate-text-gradient">
          {PERSONAL_INFO.name}
        </h1>
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-display font-semibold text-text-primary mb-6">{PERSONAL_INFO.title}</h2>
        <p className="max-w-3xl mx-auto text-lg sm:text-xl text-text-secondary mb-8">{PERSONAL_INFO.bio}</p>
        
        {/* Core Specialization Pills */}
        <div className="flex flex-wrap justify-center items-center gap-3 mb-10 max-w-2xl mx-auto animate-fade-in-up">
          {['⚡ Scalable APIs', '☁️ Systems Architecture', '🎨 Interactive Web Apps', '🗄️ Database Design'].map((tag) => (
            <span 
              key={tag}
              className="bg-primary/10 text-primary border border-primary/20 text-sm md:text-base font-semibold px-4 py-2 rounded-full backdrop-blur-md hover:border-primary/50 transition-all duration-300 transform hover:scale-105"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="flex justify-center items-center space-x-6">
          {socialLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={link.label}
              className="text-text-secondary hover:text-primary transform hover:scale-125 transition-all duration-300 hover:drop-shadow-primary"
            >
              {link.icon}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
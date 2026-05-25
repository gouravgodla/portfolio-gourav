import React from 'react';
import { PERSONAL_INFO } from '../constants';
import { GithubIcon, LinkedinIcon, MailIcon } from './icons';

const Footer: React.FC = () => {
  return (
    <footer className="bg-card/50 border-t border-card-border">
      <div className="container mx-auto px-6 md:px-12 py-8 flex flex-col justify-center items-center text-center">
        <p className="text-text-secondary text-base mb-4">
          &copy; {new Date().getFullYear()} {PERSONAL_INFO.name}. All rights reserved.
        </p>
        <div className="flex items-center space-x-6">
          <a
            href={PERSONAL_INFO.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="text-text-secondary hover:text-primary transition-all duration-300 transform hover:scale-125 hover:drop-shadow-primary"
          >
            <GithubIcon className="w-5 h-5" />
          </a>
          <a
            href={PERSONAL_INFO.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="text-text-secondary hover:text-primary transition-all duration-300 transform hover:scale-125 hover:drop-shadow-primary"
          >
            <LinkedinIcon className="w-5 h-5" />
          </a>
          <a
            href={`mailto:${PERSONAL_INFO.email}`}
            aria-label="Email"
            className="text-text-secondary hover:text-primary transition-all duration-300 transform hover:scale-125 hover:drop-shadow-primary"
          >
            <MailIcon className="w-5 h-5" />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
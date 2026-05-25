import React from 'react';
import { CERTIFICATES } from '../constants';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { ExternalLinkIcon } from './icons';

const Certificates: React.FC = () => {
  const [ref, isVisible] = useScrollAnimation<HTMLDivElement>();

  return (
    <section id="certificates" ref={ref} className="py-20">
      <div className={`transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-12 tracking-tight text-text-primary">
          Licenses & <span className="text-text-accent">Certifications</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {CERTIFICATES.map((cert) => (
            <a
              key={cert.name}
              href={cert.credentialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-card rounded-lg overflow-hidden group border border-card-border hover:border-primary/50 transition-all duration-300 transform hover:-translate-y-1 block"
            >
              <div className="relative">
                <img
                  src={cert.imageUrl}
                  alt={cert.name}
                  className="w-full h-48 object-cover object-center transition-transform duration-300 group-hover:scale-105"
                />
                 <div className="absolute top-4 right-4 bg-black/50 p-2 rounded-full text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <ExternalLinkIcon className="w-5 h-5" />
                </div>
              </div>
              <div className="p-4">
                <h3 className="text-lg font-bold text-text-primary truncate">{cert.name}</h3>
                <p className="text-base text-text-secondary">{cert.organization}</p>
                <p className="text-sm text-text-secondary/70 mt-1">{cert.date}</p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certificates;
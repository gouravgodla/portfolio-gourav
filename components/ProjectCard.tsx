import React, { useState } from 'react';
import type { Project } from '../types';
import { GithubIcon, ExternalLinkIcon, ChevronDownIcon } from './icons';
import { useTiltEffect } from '../hooks/useTiltEffect';
import Skeleton from './Skeleton';

interface ProjectCardProps {
  project: Project;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  const [ref, style] = useTiltEffect<HTMLDivElement>();
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div
      ref={ref}
      style={style}
      className="bg-card rounded-lg overflow-hidden group border border-card-border hover:border-primary/50 transition-all duration-300 hover:shadow-2xl"
    >
      <div className="relative">
        <img
          src={project.imageUrl}
          alt={project.title}
          className="w-full h-56 object-cover object-center transition-transform duration-300 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-all duration-300"></div>
      </div>
      <div className="p-6">
        <div className="flex justify-between items-start mb-4">
            <h3 className="text-2xl font-bold text-text-primary">{project.title}</h3>
            <div className="flex items-center space-x-4 flex-shrink-0">
                <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-text-secondary hover:text-primary transition-colors duration-300"
                    aria-label="GitHub Repository"
                >
                    <GithubIcon />
                </a>
                <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-text-secondary hover:text-primary transition-colors duration-300"
                    aria-label="Live Demo"
                >
                    <ExternalLinkIcon />
                </a>
            </div>
        </div>
        <p className="text-text-secondary mb-4 text-base leading-relaxed">{project.description}</p>
        <div className="flex flex-wrap gap-2">
          {project.stack.map((tech, index) => (
            <span
              key={index}
              className="bg-primary/10 text-primary text-xs font-medium px-3 py-1 rounded-full"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-6">
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="flex items-center space-x-2 text-sm font-semibold text-primary/80 hover:text-primary hover:underline focus:outline-none"
            aria-expanded={isExpanded}
          >
            <span>{isExpanded ? 'Show Less' : 'Read More'}</span>
            <ChevronDownIcon className={`w-4 h-4 transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`} />
          </button>
        </div>

        <div className={`grid transition-[grid-template-rows] duration-500 ease-in-out ${isExpanded ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
          <div className="overflow-hidden">
            <div className="pt-6 mt-4 border-t border-card-border/50 text-left">
              <h4 className="text-lg font-semibold text-text-accent mb-2">Challenges</h4>
              <p className="text-text-secondary text-base mb-4">{project.challenges}</p>

              <h4 className="text-lg font-semibold text-text-accent mb-2">Solution</h4>
              <p className="text-text-secondary text-base mb-4">{project.solution}</p>

              <h4 className="text-lg font-semibold text-text-accent mb-2">Key Learnings</h4>
              <ul className="list-disc list-inside text-text-secondary text-base space-y-1">
                {project.learnings.map((learning, index) => <li key={index}>{learning}</li>)}
              </ul>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export const ProjectCardSkeleton: React.FC = () => {
  return (
    <div className="bg-card rounded-lg overflow-hidden border border-card-border">
      <Skeleton className="w-full h-56" />
      <div className="p-6">
        <Skeleton className="h-7 w-3/4 mb-4" />
        <Skeleton className="h-4 w-full mb-2" />
        <Skeleton className="h-4 w-5/6 mb-4" />
        <div className="flex flex-wrap gap-2">
          <Skeleton className="h-6 w-20 rounded-full" />
          <Skeleton className="h-6 w-24 rounded-full" />
          <Skeleton className="h-6 w-16 rounded-full" />
        </div>
      </div>
    </div>
  );
};


export default ProjectCard;
import React, { useState, useEffect } from 'react';
import { SKILLS } from '../constants';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { CodeIcon, MonitorIcon, ServerIcon, DatabaseIcon, WrenchIcon, GithubIcon, CloudIcon } from './icons';
import * as TechIcons from './TechIcons';
import Skeleton from './Skeleton';

const categoryIcons: { [key: string]: React.ReactNode } = {
  Languages: <CodeIcon className="w-5 h-5" />,
  Frontend: <MonitorIcon className="w-5 h-5" />,
  Backend: <ServerIcon className="w-5 h-5" />,
  Databases: <DatabaseIcon className="w-5 h-5" />,
  'Cloud & DevOps': <CloudIcon className="w-5 h-5" />,
  'Developer Tools': <WrenchIcon className="w-5 h-5" />,
};

const skillToIconMap: { [key: string]: React.FC<{ className?: string }> } = {
  'JavaScript': TechIcons.JavaScriptIcon,
  'TypeScript': TechIcons.TypeScriptIcon,
  'Python': TechIcons.PythonIcon,
  'SQL': TechIcons.SQLIcon,
  'C++': TechIcons.CppIcon,
  'HTML5': TechIcons.HTML5Icon,
  'CSS3': TechIcons.CSS3Icon,
  'Sass': TechIcons.SassIcon,
  'React.js': TechIcons.ReactIcon,
  'Next.js': TechIcons.NextJSIcon,
  'Redux': TechIcons.ReduxIcon,
  'Zustand': TechIcons.ZustandIcon,
  'Vite': TechIcons.ViteIcon,
  'Tailwind CSS': TechIcons.TailwindCSSIcon,
  'Bootstrap': TechIcons.BootstrapIcon,
  'Node.js': TechIcons.NodeJSIcon,
  'Express.js': TechIcons.ExpressJSIcon,
  'Mongoose': TechIcons.MongooseIcon,
  'JWT': TechIcons.JwtIcon,
  'GraphQL': TechIcons.GraphQLIcon,
  'PostgreSQL': TechIcons.PostgreSQLIcon,
  'MongoDB': TechIcons.MongoDBIcon,
  'Redis': TechIcons.RedisIcon,
  'AWS': TechIcons.AwsIcon,
  'Docker': TechIcons.DockerIcon,
  'Vercel': TechIcons.VercelIcon,
  'GitHub Actions': TechIcons.GithubActionsIcon,
  'Git': TechIcons.GitIcon,
  'GitHub': GithubIcon,
  'VS Code': TechIcons.VscodeIcon,
  'Notion': TechIcons.NotionIcon,
  'Postman': TechIcons.PostmanIcon,
};

const SkillCategorySkeleton: React.FC = () => (
  <div className="bg-card p-6 rounded-lg border border-card-border">
    <Skeleton className="h-8 w-48 mb-6" />
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {Array.from({ length: 6 }).map((_, index) => (
        <div key={index} className="bg-background/50 p-4 rounded-lg">
          <div className="flex justify-between items-center mb-2">
            <Skeleton className="h-6 w-32" />
            <Skeleton className="h-5 w-12" />
          </div>
          <Skeleton className="w-full h-2.5 rounded-full" />
        </div>
      ))}
    </div>
  </div>
);

const Skills: React.FC = () => {
  const [ref, isVisible] = useScrollAnimation<HTMLDivElement>();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section id="skills" ref={ref} className="py-20">
      <div className={`transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-12 tracking-tight text-text-primary">
          Technical <span className="text-text-accent">Skills</span>
        </h2>
        <div className="space-y-12">
          {isLoading
            ? Array.from({ length: 3 }).map((_, index) => <SkillCategorySkeleton key={index} />)
            : SKILLS.map((category) => (
            <div
              key={category.title}
              className="bg-card p-6 rounded-lg border border-card-border"
            >
              <h3 className="text-2xl font-semibold text-text-primary mb-6 flex items-center gap-4">
                <span className="bg-primary/10 p-2 rounded-md text-primary">
                  {categoryIcons[category.title]}
                </span>
                <span>{category.title}</span>
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {category.skills.map((skill) => {
                  const Icon = skillToIconMap[skill.name];
                  return (
                    <div
                      key={skill.name}
                      className="bg-background/50 p-4 rounded-lg"
                    >
                      <div className="flex justify-between items-center mb-2">
                        <div className="flex items-center gap-3">
                          {Icon && <Icon className="w-6 h-6 text-text-secondary" />}
                          <span className="font-bold text-text-primary">{skill.name}</span>
                        </div>
                        <span className="text-sm font-semibold text-primary">{skill.level}%</span>
                      </div>
                      <div 
                        className="w-full bg-card-border/50 rounded-full h-2.5"
                        role="progressbar"
                        aria-valuenow={skill.level}
                        aria-valuemin={0}
                        aria-valuemax={100}
                        aria-label={`${skill.name} proficiency`}
                      >
                        <div 
                          className="bg-primary h-2.5 rounded-full transition-all duration-1000 ease-out" 
                          style={{ width: isVisible ? `${skill.level}%` : '0%' }}
                        ></div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
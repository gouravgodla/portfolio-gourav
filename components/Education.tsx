import React from 'react';
import { EDUCATION } from '../constants';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const Education: React.FC = () => {
  const [ref, isVisible] = useScrollAnimation<HTMLDivElement>();

  return (
    <section id="education" ref={ref} className="py-20">
      <div className={`transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-12 tracking-tight text-text-primary">
          <span className="text-text-accent">Education</span>
        </h2>
        <div className="max-w-3xl mx-auto bg-card rounded-lg p-6 sm:p-8 border border-card-border">
          {EDUCATION.map((edu, index) => (
            <div key={edu.university}>
              <div className="flex flex-col sm:flex-row justify-between items-start mb-2">
                <div className="mb-2 sm:mb-0">
                  <h3 className="text-2xl sm:text-3xl font-bold text-text-primary">{edu.university}</h3>
                  <p className="text-lg sm:text-xl text-text-secondary">{edu.degree} in {edu.major}</p>
                   {edu.grade && <p className="text-md sm:text-lg text-text-secondary/70 mt-1">Grade: {edu.grade}</p>}
                </div>
                <p className="text-text-secondary flex-shrink-0 sm:text-right mt-2 sm:mt-0">{edu.dates}</p>
              </div>
              <p className="text-text-secondary/70 mb-6">{edu.location}</p>
              
              {edu.coursework && edu.coursework.length > 0 && (
                <>
                  <h4 className="text-xl font-semibold text-text-accent mb-3">Relevant Coursework</h4>
                  <div className="flex flex-wrap gap-2">
                    {edu.coursework.map((course) => (
                      <span key={course} className="bg-card-border/50 text-text-secondary text-base px-3 py-1 rounded-full">
                        {course}
                      </span>
                    ))}
                  </div>
                </>
              )}

              {index < EDUCATION.length - 1 && (
                <hr className="my-8 border-card-border" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
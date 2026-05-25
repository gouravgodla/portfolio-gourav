import React, { useEffect, useRef } from 'react';

const Cursor: React.FC = () => {
  const dotRef = useRef<HTMLDivElement>(null);
  const outlineRef = useRef<HTMLDivElement>(null);
  // FIX: Initialize useRef with 0. `requestAnimationFrame` returns a non-zero ID.
  const requestRef = useRef<number>(0);

  const mousePos = useRef({ x: 0, y: 0 });
  const outlinePos = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mousePos.current = { x: e.clientX, y: e.clientY };
    };

    const handleMouseDown = () => {
      if (outlineRef.current) {
        outlineRef.current.classList.add('click');
        setTimeout(() => {
          outlineRef.current?.classList.remove('click');
        }, 400); // Animation duration
      }
    };

    const handleMouseEnter = () => outlineRef.current?.classList.add('grow');
    const handleMouseLeave = () => outlineRef.current?.classList.remove('grow');
    
    const interactiveElements = Array.from(document.querySelectorAll('a, button, [role="button"]'));

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mousedown', handleMouseDown);
    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', handleMouseEnter);
        el.addEventListener('mouseleave', handleMouseLeave);
    });
    
    const animate = () => {
        outlinePos.current.x += (mousePos.current.x - outlinePos.current.x) * 0.2;
        outlinePos.current.y += (mousePos.current.y - outlinePos.current.y) * 0.2;
        
        if (dotRef.current) {
            dotRef.current.style.transform = `translate(calc(${mousePos.current.x}px - 50%), calc(${mousePos.current.y}px - 50%))`;
        }
        if (outlineRef.current) {
            outlineRef.current.style.transform = `translate(calc(${outlinePos.current.x}px - 50%), calc(${outlinePos.current.y}px - 50%))`;
        }
        
        requestRef.current = requestAnimationFrame(animate);
    };
    
    requestRef.current = requestAnimationFrame(animate);

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mousedown', handleMouseDown);
      interactiveElements.forEach(el => {
          el.removeEventListener('mouseenter', handleMouseEnter);
          el.removeEventListener('mouseleave', handleMouseLeave);
      });
      if(requestRef.current) {
          cancelAnimationFrame(requestRef.current);
      }
    };
  }, []);
  
  useEffect(() => {
    const handleMouseLeaveDoc = () => {
        if (dotRef.current) dotRef.current.style.opacity = '0';
        if (outlineRef.current) outlineRef.current.style.opacity = '0';
    };
    const handleMouseEnterDoc = () => {
        if (dotRef.current) dotRef.current.style.opacity = '1';
        if (outlineRef.current) outlineRef.current.style.opacity = '1';
    };

    document.documentElement.addEventListener('mouseleave', handleMouseLeaveDoc);
    document.documentElement.addEventListener('mouseenter', handleMouseEnterDoc);

    return () => {
        document.documentElement.removeEventListener('mouseleave', handleMouseLeaveDoc);
        document.documentElement.removeEventListener('mouseenter', handleMouseEnterDoc);
    }
  }, []);

  return (
    <>
      <div ref={outlineRef} className="cursor-outline" />
      <div ref={dotRef} className="cursor-dot" />
    </>
  );
};

export default Cursor;

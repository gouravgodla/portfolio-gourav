import { useRef, useEffect, useState } from 'react';

// FIX: Added an explicit return type to ensure TypeScript infers a tuple,
// not an array of a union type, which resolves type errors in consuming components.
export const useTiltEffect = <T extends HTMLElement>(): [React.RefObject<T>, React.CSSProperties] => {
  const ref = useRef<T>(null);
  const [style, setStyle] = useState<React.CSSProperties>({});

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY, currentTarget } = e;
      const { left, top, width, height } = (currentTarget as HTMLElement).getBoundingClientRect();
      const x = (clientX - left) / width;
      const y = (clientY - top) / height;

      const rotateX = (y - 0.5) * -25;
      const rotateY = (x - 0.5) * 25;

      setStyle({
        transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.05, 1.05, 1.05)`,
        transition: 'transform 0.1s ease-out',
      });
    };

    const handleMouseLeave = () => {
      setStyle({
        transform: 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)',
        transition: 'transform 0.6s cubic-bezier(0.23, 1, 0.32, 1)',
      });
    };

    element.addEventListener('mousemove', handleMouseMove);
    element.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      element.removeEventListener('mousemove', handleMouseMove);
      element.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return [ref, style];
};

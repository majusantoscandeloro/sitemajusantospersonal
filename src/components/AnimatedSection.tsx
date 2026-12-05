import { useRef, useState, useEffect } from 'react';
import { cn } from '@/lib/utils';

interface AnimatedSectionProps {
  children: React.ReactNode;
  className?: string;
  animation?: 'fade-in' | 'slide-up' | 'slide-left' | 'scale-in';
  delay?: number;
}

const AnimatedSection = ({ 
  children, 
  className = '',
  animation = 'fade-in',
  delay = 0 
}: AnimatedSectionProps) => {
  const ref = useRef<HTMLDivElement>(null);
  // Visível na primeira pintura (servidor e cliente). Só esconde o que ainda
  // está fora da tela, para a animação não apagar texto que o usuário já vê.
  const [phase, setPhase] = useState<'visible' | 'waiting' | 'shown'>('visible');

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const rect = element.getBoundingClientRect();
    const alreadyVisible = rect.top < window.innerHeight - 48 && rect.bottom > 0;
    if (alreadyVisible) return;

    setPhase('waiting');
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setPhase('shown');
          observer.disconnect();
        }
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px',
      }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const animationClasses = {
    'fade-in': phase === 'waiting' ? 'opacity-0' : phase === 'shown' ? 'animate-fade-in opacity-100' : 'opacity-100',
    'slide-up': phase === 'waiting' ? 'opacity-0 translate-y-8' : phase === 'shown' ? 'animate-fade-in opacity-100 translate-y-0' : 'opacity-100 translate-y-0',
    'slide-left': phase === 'waiting' ? 'opacity-0 -translate-x-8' : phase === 'shown' ? 'animate-slide-in-left opacity-100 translate-x-0' : 'opacity-100 translate-x-0',
    'scale-in': phase === 'waiting' ? 'opacity-0 scale-95' : phase === 'shown' ? 'animate-scale-in opacity-100 scale-100' : 'opacity-100 scale-100',
  };

  return (
    <div
      ref={ref}
      className={cn(
        'transition-all duration-700 ease-out',
        animationClasses[animation],
        className
      )}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};

export default AnimatedSection;

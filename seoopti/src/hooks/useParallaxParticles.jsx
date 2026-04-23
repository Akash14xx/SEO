import { useEffect, useRef } from 'react';

const useParallaxParticles = () => {
  const particlesRef = useRef([]);
  const scrollRef = useRef(0);
  const mouseRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    // Create particles
    const container = document.createElement('div');
    container.className = 'fixed inset-0 pointer-events-none z-0';
    container.id = 'particle-container';
    document.body.appendChild(container);

    const particleCount = 50;
    const particles = [];

    for (let i = 0; i < particleCount; i++) {
      const particle = document.createElement('div');
      particle.className = 'particle absolute rounded-full';
      
      // Random properties
      const size = Math.random() * 4 + 1;
      const x = Math.random() * 100;
      const y = Math.random() * 100;
      const delay = Math.random() * 5;
      const duration = Math.random() * 10 + 10;
      const color = Math.random() > 0.5 ? 'cyan' : 'teal';
      
      particle.style.width = `${size}px`;
      particle.style.height = `${size}px`;
      particle.style.left = `${x}%`;
      particle.style.top = `${y}%`;
      particle.style.background = color === 'cyan' 
        ? 'rgba(0, 255, 255, 0.6)' 
        : 'rgba(0, 204, 153, 0.6)';
      particle.style.boxShadow = `0 0 ${size * 4}px ${color === 'cyan' ? 'cyan' : 'teal'}`;
      particle.style.animation = `float ${duration}s ease-in-out ${delay}s infinite`;
      
      container.appendChild(particle);
      
      particles.push({
        element: particle,
        speedX: (Math.random() - 0.5) * 0.5,
        speedY: (Math.random() - 0.5) * 0.5,
        baseX: x,
        baseY: y,
        range: Math.random() * 20 + 10
      });
    }

    particlesRef.current = particles;

    // Handle scroll and mouse movement
    const handleScroll = () => {
      scrollRef.current = window.scrollY;
      updateParticles();
    };

    const handleMouseMove = (e) => {
      mouseRef.current = {
        x: (e.clientX / window.innerWidth - 0.5) * 2,
        y: (e.clientY / window.innerHeight - 0.5) * 2
      };
      updateParticles();
    };

    const updateParticles = () => {
      particlesRef.current.forEach((particle) => {
        const scrollOffset = scrollRef.current * 0.05;
        const mouseOffsetX = mouseRef.current.x * 10;
        const mouseOffsetY = mouseRef.current.y * 10;
        
        const moveX = Math.sin(Date.now() * 0.001 + particle.baseX) * particle.range + mouseOffsetX;
        const moveY = Math.cos(Date.now() * 0.001 + particle.baseY) * particle.range + scrollOffset + mouseOffsetY;
        
        particle.element.style.transform = `translate(${moveX}px, ${moveY}px)`;
      });
      requestAnimationFrame(updateParticles);
    };

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('mousemove', handleMouseMove);
    
    const animationFrame = requestAnimationFrame(updateParticles);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrame);
      container.remove();
    };
  }, []);

  return null;
};

export default useParallaxParticles;
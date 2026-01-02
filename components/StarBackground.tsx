
import React, { useEffect, useRef } from 'react';

interface StarBackgroundProps {
  isDarkMode: boolean;
}

const StarBackground: React.FC<StarBackgroundProps> = ({ isDarkMode }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let stars: Star[] = [];
    const starCount = 150;

    class Star {
      x: number;
      y: number;
      size: number;
      speed: number;
      opacity: number;
      fade: number;

      constructor() {
        this.x = Math.random() * canvas!.width;
        this.y = Math.random() * canvas!.height;
        this.size = Math.random() * 1.5;
        this.speed = Math.random() * 0.05;
        this.opacity = Math.random();
        this.fade = Math.random() * 0.02 * (Math.random() > 0.5 ? 1 : -1);
      }

      update() {
        this.y -= this.speed;
        if (this.y < 0) this.y = canvas!.height;
        
        this.opacity += this.fade;
        if (this.opacity > 1 || this.opacity < 0.1) this.fade = -this.fade;
      }

      draw() {
        if (!ctx) return;
        ctx.fillStyle = isDarkMode ? `rgba(255, 255, 255, ${this.opacity})` : `rgba(50, 50, 200, ${this.opacity * 0.5})`;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    const init = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      stars = Array.from({ length: starCount }, () => new Star());
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      stars.forEach(star => {
        star.update();
        star.draw();
      });
      animationFrameId = requestAnimationFrame(animate);
    };

    init();
    animate();

    const handleResize = () => {
      init();
    };

    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, [isDarkMode]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed top-0 left-0 w-full h-full pointer-events-none z-[-1]"
    />
  );
};

export default StarBackground;

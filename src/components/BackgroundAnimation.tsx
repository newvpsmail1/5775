import React, { useEffect, useRef } from 'react';

interface BackgroundAnimationProps {
  isDarkMode: boolean;
}

export const BackgroundAnimation: React.FC<BackgroundAnimationProps> = ({ isDarkMode }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    // If dark mode, don't run day particles or adjust colors
    if (isDarkMode) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    // Particle nodes definition
    interface Particle {
      x: number;
      y: number;
      radius: number;
      vx: number;
      vy: number;
      alpha: number;
      targetAlpha: number;
      pulseSpeed: number;
      color: string;
    }

    const particles: Particle[] = [];
    const particleCount = Math.min(38, Math.floor(width / 35));

    const colors = [
      'rgba(4, 99, 92, ',       // #04635c
      'rgba(0, 168, 142, ',     // bright emerald
      'rgba(255, 255, 255, ',   // frosted white specular
      'rgba(142, 212, 192, ',   // soft cyan glow
    ];

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 3 + 1.2,
        vx: (Math.random() - 0.5) * 0.45,
        vy: (Math.random() - 0.5) * 0.45,
        alpha: Math.random() * 0.5 + 0.2,
        targetAlpha: Math.random() * 0.6 + 0.2,
        pulseSpeed: 0.006 + Math.random() * 0.01,
        color: colors[Math.floor(Math.random() * colors.length)],
      });
    }

    // Gentle wave parameters
    let waveStep = 0;

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Draw subtle ambient organic wave gradients
      waveStep += 0.003;
      
      // Wave 1
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(0, height * 0.35 + Math.sin(waveStep) * 45);
      ctx.bezierCurveTo(
        width * 0.3,
        height * 0.25 + Math.cos(waveStep * 1.2) * 60,
        width * 0.7,
        height * 0.45 + Math.sin(waveStep * 0.8) * 55,
        width,
        height * 0.35 + Math.cos(waveStep) * 45
      );
      ctx.lineTo(width, height);
      ctx.lineTo(0, height);
      ctx.closePath();
      const grad1 = ctx.createLinearGradient(0, 0, width, height);
      grad1.addColorStop(0, 'rgba(4, 99, 92, 0.08)');
      grad1.addColorStop(0.5, 'rgba(0, 180, 150, 0.05)');
      grad1.addColorStop(1, 'rgba(4, 99, 92, 0.12)');
      ctx.fillStyle = grad1;
      ctx.fill();
      ctx.restore();

      // Wave 2 - Counter flow
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(0, height * 0.75 + Math.cos(waveStep * 0.9) * 40);
      ctx.bezierCurveTo(
        width * 0.4,
        height * 0.85 + Math.sin(waveStep * 1.1) * 50,
        width * 0.65,
        height * 0.65 + Math.cos(waveStep * 0.7) * 45,
        width,
        height * 0.75 + Math.sin(waveStep * 0.9) * 40
      );
      ctx.lineTo(width, height);
      ctx.lineTo(0, height);
      ctx.closePath();
      const grad2 = ctx.createLinearGradient(width, 0, 0, height);
      grad2.addColorStop(0, 'rgba(255, 255, 255, 0.06)');
      grad2.addColorStop(1, 'rgba(4, 99, 92, 0.07)');
      ctx.fillStyle = grad2;
      ctx.fill();
      ctx.restore();

      // Draw and update gentle floating particles
      particles.forEach((p, idx) => {
        p.x += p.vx;
        p.y += p.vy;

        // Wrap around boundaries
        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;
        if (p.y < -10) p.y = height + 10;
        if (p.y > height + 10) p.y = -10;

        // Pulse alpha
        p.alpha += (p.targetAlpha - p.alpha) * p.pulseSpeed;
        if (Math.abs(p.targetAlpha - p.alpha) < 0.04) {
          p.targetAlpha = Math.random() * 0.6 + 0.15;
        }

        // Draw particle glow
        ctx.save();
        ctx.beginPath();
        const radGrad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.radius * 3);
        radGrad.addColorStop(0, `${p.color}${p.alpha})`);
        radGrad.addColorStop(1, `${p.color}0)`);
        ctx.fillStyle = radGrad;
        ctx.arc(p.x, p.y, p.radius * 3, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        // Connect nearby particles with subtle ethereal lines
        for (let j = idx + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p.x - p2.x;
          const dy = p.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 130) {
            ctx.save();
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            const lineAlpha = (1 - dist / 130) * 0.14;
            ctx.strokeStyle = `rgba(255, 255, 255, ${lineAlpha})`;
            ctx.lineWidth = 0.75;
            ctx.stroke();
            ctx.restore();
          }
        }
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [isDarkMode]);

  if (isDarkMode) return null;

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      style={{ opacity: 0.85 }}
    />
  );
};

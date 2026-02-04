import React, { useEffect, useRef } from 'react';

const CyberpunkCursor = () => {
  const canvasRef = useRef(null);
  const particlesRef = useRef([]);
  const glitchesRef = useRef([]);
  const cursorRef = useRef({ x: 0, y: 0 });
  const trailRef = useRef([]);
  const animationRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    
    const setCanvasSize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    setCanvasSize();
    window.addEventListener('resize', setCanvasSize);

    // Cyberpunk color palette
    const colors = {
      cyan: '#5ef6ff',
      magenta: '#f75049',
      yellow: '#fcee09',
      neonPink: '#ff2a6d',
      neonBlue: '#05d9e8'
    };

    // Particle class for cyber sparks
    class CyberParticle {
      constructor(x, y, isClick = false) {
        this.x = x;
        this.y = y;
        this.size = isClick ? Math.random() * 4 + 2 : Math.random() * 2 + 1;
        this.speedX = (Math.random() - 0.5) * (isClick ? 6 : 3);
        this.speedY = (Math.random() - 0.5) * (isClick ? 6 : 3);
        this.color = Object.values(colors)[Math.floor(Math.random() * 5)];
        this.life = 100;
        this.isClick = isClick;
        this.glitchOffset = Math.random() * 5;
      }

      update() {
        this.x += this.speedX;
        this.y += this.speedY;
        this.speedX *= 0.98;
        this.speedY *= 0.98;
        this.life -= this.isClick ? 1.5 : 2.5;
        if (this.size > 0.1) this.size -= 0.05;
      }

      draw() {
        ctx.save();
        
        // Glitch effect on particles
        if (Math.random() > 0.7) {
          ctx.shadowBlur = 20;
          ctx.shadowColor = this.color;
        }
        
        ctx.globalAlpha = this.life / 100;
        ctx.fillStyle = this.color;
        
        // Draw main particle
        ctx.fillRect(this.x - this.size / 2, this.y - this.size / 2, this.size, this.size);
        
        // Glitch copies
        if (Math.random() > 0.8) {
          ctx.fillStyle = colors.cyan;
          ctx.fillRect(this.x - this.size / 2 + this.glitchOffset, this.y - this.size / 2, this.size, this.size);
          ctx.fillStyle = colors.magenta;
          ctx.fillRect(this.x - this.size / 2 - this.glitchOffset, this.y - this.size / 2, this.size, this.size);
        }
        
        ctx.restore();
      }
    }

    // Glitch text effect
    class GlitchText {
      constructor(x, y, text) {
        this.x = x;
        this.y = y;
        this.text = text;
        this.life = 30;
        this.offset = Math.random() * 10 - 5;
      }

      update() {
        this.life -= 2;
        this.offset = Math.random() * 10 - 5;
      }

      draw() {
        ctx.save();
        ctx.font = '12px monospace';
        ctx.globalAlpha = this.life / 30;
        
        // Main text
        ctx.fillStyle = colors.cyan;
        ctx.fillText(this.text, this.x + this.offset, this.y);
        
        // Glitch copies
        ctx.fillStyle = colors.magenta;
        ctx.fillText(this.text, this.x - this.offset, this.y + 1);
        
        ctx.restore();
      }
    }

    const handleMouseMove = (e) => {
      const newPos = { x: e.clientX, y: e.clientY };
      
      // Store trail
      trailRef.current.push({ ...newPos, life: 20 });
      if (trailRef.current.length > 15) {
        trailRef.current.shift();
      }
      
      cursorRef.current = newPos;
      
      // Create cyber sparks randomly
      if (Math.random() > 0.5) {
        particlesRef.current.push(new CyberParticle(e.clientX, e.clientY));
      }
    };

    const handleClick = (e) => {
      // Explosion of particles
      for (let i = 0; i < 20; i++) {
        particlesRef.current.push(new CyberParticle(e.clientX, e.clientY, true));
      }
      
      // Random glitch text
      const glitchTexts = ['>>>', '<<<', '|||', '░░░', '▓▓▓', 'ERROR', 'SYNC', '01010'];
      const text = glitchTexts[Math.floor(Math.random() * glitchTexts.length)];
      glitchesRef.current.push(new GlitchText(
        e.clientX + (Math.random() - 0.5) * 50,
        e.clientY + (Math.random() - 0.5) * 50,
        text
      ));
    };

    const drawCyberpunkCursor = () => {
      const x = cursorRef.current.x;
      const y = cursorRef.current.y;

      // Draw trail with scanline effect
      trailRef.current.forEach((point, index) => {
        point.life -= 1;
        
        ctx.save();
        ctx.globalAlpha = point.life / 20;
        
        // Outer glow
        const gradient = ctx.createRadialGradient(point.x, point.y, 0, point.x, point.y, 15);
        gradient.addColorStop(0, colors.cyan);
        gradient.addColorStop(0.5, colors.neonBlue);
        gradient.addColorStop(1, 'rgba(5, 217, 232, 0)');
        
        ctx.fillStyle = gradient;
        ctx.fillRect(point.x - 15, point.y - 15, 30, 30);
        ctx.restore();
      });
      
      trailRef.current = trailRef.current.filter(point => point.life > 0);

      // Main cursor - crosshair style
      ctx.save();
      ctx.strokeStyle = colors.cyan;
      ctx.lineWidth = 2;
      ctx.shadowBlur = 15;
      ctx.shadowColor = colors.cyan;

      // Outer circle
      ctx.beginPath();
      ctx.arc(x, y, 20, 0, Math.PI * 2);
      ctx.stroke();

      // Inner circle
      ctx.beginPath();
      ctx.arc(x, y, 5, 0, Math.PI * 2);
      ctx.stroke();

      // Crosshair lines
      ctx.beginPath();
      ctx.moveTo(x - 25, y);
      ctx.lineTo(x - 22, y);
      ctx.moveTo(x + 22, y);
      ctx.lineTo(x + 25, y);
      ctx.moveTo(x, y - 25);
      ctx.lineTo(x, y - 22);
      ctx.moveTo(x, y + 22);
      ctx.lineTo(x, y + 25);
      ctx.stroke();

      // Corner brackets
      ctx.strokeStyle = colors.yellow;
      ctx.lineWidth = 2;
      const cornerSize = 8;
      const offset = 18;
      
      // Top-left
      ctx.beginPath();
      ctx.moveTo(x - offset, y - offset + cornerSize);
      ctx.lineTo(x - offset, y - offset);
      ctx.lineTo(x - offset + cornerSize, y - offset);
      ctx.stroke();
      
      // Top-right
      ctx.beginPath();
      ctx.moveTo(x + offset - cornerSize, y - offset);
      ctx.lineTo(x + offset, y - offset);
      ctx.lineTo(x + offset, y - offset + cornerSize);
      ctx.stroke();
      
      // Bottom-left
      ctx.beginPath();
      ctx.moveTo(x - offset, y + offset - cornerSize);
      ctx.lineTo(x - offset, y + offset);
      ctx.lineTo(x - offset + cornerSize, y + offset);
      ctx.stroke();
      
      // Bottom-right
      ctx.beginPath();
      ctx.moveTo(x + offset - cornerSize, y + offset);
      ctx.lineTo(x + offset, y + offset);
      ctx.lineTo(x + offset, y + offset - cornerSize);
      ctx.stroke();

      // Random glitch effect on cursor
      if (Math.random() > 0.95) {
        ctx.strokeStyle = colors.magenta;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(x + Math.random() * 4 - 2, y + Math.random() * 4 - 2, 20, 0, Math.PI * 2);
        ctx.stroke();
      }

      ctx.restore();

      // Scanning line animation
      const time = Date.now() * 0.01;
      ctx.save();
      ctx.strokeStyle = colors.neonBlue;
      ctx.globalAlpha = 0.3;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(x - 30, y + Math.sin(time) * 5);
      ctx.lineTo(x + 30, y + Math.sin(time) * 5);
      ctx.stroke();
      ctx.restore();
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw and update particles
      particlesRef.current = particlesRef.current.filter(particle => {
        particle.update();
        particle.draw();
        return particle.life > 0;
      });

      // Draw and update glitch texts
      glitchesRef.current = glitchesRef.current.filter(glitch => {
        glitch.update();
        glitch.draw();
        return glitch.life > 0;
      });

      // Draw cyberpunk cursor
      drawCyberpunkCursor();

      animationRef.current = requestAnimationFrame(animate);
    };

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('click', handleClick);
    animate();

    return () => {
      window.removeEventListener('resize', setCanvasSize);
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('click', handleClick);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 9999,
      }}
    />
  );
};

export default CyberpunkCursor;
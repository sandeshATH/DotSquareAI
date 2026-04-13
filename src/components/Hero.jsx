import { useEffect, useRef } from 'react';
import './Hero.css';

const Hero = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let width, height, particles = [];
    const PARTICLE_COUNT = 80;
    const CONNECTION_DIST = 130;

    function resize() {
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    }

    class Particle {
      constructor() {
        this.reset();
      }
      reset() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.vx = (Math.random() - 0.5) * 0.4;
        this.vy = (Math.random() - 0.5) * 0.4;
        this.r = Math.random() * 2 + 1;
        this.alpha = Math.random() * 0.5 + 0.2;
      }
      update() {
        this.x += this.vx;
        this.y += this.vy;
        if (this.x < 0 || this.x > width) this.vx *= -1;
        if (this.y < 0 || this.y > height) this.vy *= -1;
      }
    }

    function init() {
      resize();
      particles = [];
      for (let i = 0; i < PARTICLE_COUNT; i++) {
        particles.push(new Particle());
      }
    }

    function draw() {
      ctx.clearRect(0, 0, width, height);
      particles.forEach(p => p.update());

      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < CONNECTION_DIST) {
            const opacity = (1 - dist / CONNECTION_DIST) * 0.18;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(55, 138, 221, ${opacity})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }

      particles.forEach(p => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(55, 138, 221, ${p.alpha})`;
        ctx.fill();
      });

      requestAnimationFrame(draw);
    }

    init();
    const frameId = requestAnimationFrame(draw);
    window.addEventListener('resize', init);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('resize', init);
    };
  }, []);

  return (
    <section className="hero" id="hero">
      <canvas ref={canvasRef} id="particleCanvas"></canvas>
      <div className="hero-content fade-in">
        <div className="aws-badge">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="#FF9900"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>
          <span>AWS Certified Partner</span>
        </div>
        <h1 className="hero-headline">
          Intelligent Automation.<br/>
          <span className="gradient-text">Powered by AI.</span><br/>
          Built on AWS.
        </h1>
        <p className="hero-subheadline">
          We design and deploy custom AI solutions that transform how businesses operate — faster, smarter, and at scale.
        </p>
        <div className="hero-cta">
          <a href="#contact" className="btn btn-primary">Get a Free Consultation</a>
          <a href="#services" className="btn btn-outline">Explore Our Services</a>
        </div>
        <div className="aws-partner-badge">
          <div className="aws-partner-inner">
            <svg width="40" height="24" viewBox="0 0 40 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <text x="0" y="18" font-family="Arial Black" font-size="14" font-weight="900" fill="#FF9900">aws</text>
            </svg>
            <div className="aws-partner-text">
              <span className="aws-partner-label">Partner</span>
              <span className="aws-partner-tier">Advanced Tier</span>
            </div>
          </div>
        </div>
      </div>
      <div className="hero-visual">
        <svg className="hero-svg" viewBox="0 0 500 500" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="250" cy="250" r="200" stroke="#185FA5" stroke-width="1" stroke-dasharray="8 6" opacity="0.4"/>
          <circle cx="250" cy="250" r="150" stroke="#378ADD" stroke-width="1" stroke-dasharray="4 8" opacity="0.3"/>
          <polygon points="250,150 330,195 330,285 250,330 170,285 170,195" fill="none" stroke="#378ADD" stroke-width="1.5" opacity="0.6"/>
          <polygon points="250,180 295,225 250,270 205,225" fill="none" stroke="#FF9900" stroke-width="1.5" opacity="0.7"/>
          <circle cx="250" cy="225" r="20" fill="#185FA5" opacity="0.8"/>
          <circle cx="250" cy="225" r="8" fill="#FF9900"/>
          <circle cx="250" cy="50" r="6" fill="#378ADD" className="pulse-node"/>
          <circle cx="430" cy="150" r="5" fill="#378ADD" className="pulse-node"/>
          <circle cx="430" cy="350" r="6" fill="#378ADD" className="pulse-node"/>
          <circle cx="250" cy="450" r="5" fill="#378ADD" className="pulse-node"/>
          <circle cx="70" cy="350" r="6" fill="#378ADD" className="pulse-node"/>
          <circle cx="70" cy="150" r="5" fill="#378ADD" className="pulse-node"/>
          <line x1="250" y1="50" x2="250" y2="150" stroke="#378ADD" stroke-width="1" opacity="0.4"/>
          <line x1="430" y1="150" x2="330" y2="195" stroke="#378ADD" stroke-width="1" opacity="0.4"/>
          <line x1="430" y1="350" x2="330" y2="285" stroke="#378ADD" stroke-width="1" opacity="0.4"/>
          <line x1="250" y1="450" x2="250" y2="330" stroke="#378ADD" stroke-width="1" opacity="0.4"/>
          <line x1="70" y1="350" x2="170" y2="285" stroke="#378ADD" stroke-width="1" opacity="0.4"/>
          <line x1="70" y1="150" x2="170" y2="195" stroke="#378ADD" stroke-width="1" opacity="0.4"/>
        </svg>
      </div>
      <div className="hero-scroll-cue">
        <span>Scroll to explore</span>
        <div className="scroll-line"></div>
      </div>
    </section>
  );
};

export default Hero;

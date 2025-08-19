import React, { useEffect, useRef, useState } from "react";
import { Button } from "./ui/button";
import { ArrowRight, Sparkles, Zap, Play } from "lucide-react";
import { heroData, brandInfo } from "../data/mock";

const HeroSection = () => {
  const phoneRef = useRef(null);
  const bgRef = useRef(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!phoneRef.current) return;
      
      const rect = phoneRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      
      const deltaX = (e.clientX - centerX) * 0.02;
      const deltaY = (e.clientY - centerY) * 0.02;
      
      setMousePos({ x: e.clientX, y: e.clientY });
      
      phoneRef.current.style.transform = `
        perspective(1000px) 
        rotateX(${-deltaY}deg) 
        rotateY(${deltaX}deg) 
        scale(1.02)
      `;
    };

    const handleMouseLeave = () => {
      if (!phoneRef.current) return;
      phoneRef.current.style.transform = `
        perspective(1000px) 
        rotateX(0deg) 
        rotateY(0deg) 
        scale(1)
      `;
    };

    const handleScroll = () => {
      const scrolled = window.pageYOffset;
      const parallax = scrolled * 0.5;
      
      if (bgRef.current) {
        bgRef.current.style.transform = `translateY(${parallax}px)`;
      }
    };

    const heroElement = document.querySelector('.hero-section');
    if (heroElement) {
      heroElement.addEventListener('mousemove', handleMouseMove);
      heroElement.addEventListener('mouseleave', handleMouseLeave);
    }

    window.addEventListener('scroll', handleScroll);

    return () => {
      if (heroElement) {
        heroElement.removeEventListener('mousemove', handleMouseMove);
        heroElement.removeEventListener('mouseleave', handleMouseLeave);
      }
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <section className="hero-section relative min-h-screen flex items-center justify-center overflow-hidden bg-cyber-dark cyber-grid">
      {/* Animated Background Elements */}
      <div ref={bgRef} className="parallax-bg absolute inset-0 overflow-hidden">
        {/* Floating Orbs */}
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-cyber-primary/20 rounded-full blur-3xl animate-float"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-cyber-secondary/20 rounded-full blur-3xl animate-float" style={{animationDelay: '1s'}}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-cyber-accent/10 rounded-full blur-3xl animate-pulse-glow"></div>
        
        {/* Matrix Rain Effect */}
        {Array.from({ length: 20 }).map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-cyber-primary animate-matrix-rain opacity-70"
            style={{
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 4}s`,
              animationDuration: `${4 + Math.random() * 2}s`
            }}
          />
        ))}
        
        {/* Cyber Scan Lines */}
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-cyber-primary to-transparent animate-cyber-scan opacity-50"></div>
        <div className="absolute top-1/3 left-0 w-full h-px bg-gradient-to-r from-transparent via-cyber-secondary to-transparent animate-cyber-scan opacity-30" style={{animationDelay: '1s'}}></div>
        <div className="absolute top-2/3 left-0 w-full h-px bg-gradient-to-r from-transparent via-cyber-accent to-transparent animate-cyber-scan opacity-40" style={{animationDelay: '2s'}}></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8 py-20 z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="text-center lg:text-left space-y-8">
            <div className="space-y-6">
              <div className="inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-cyber-primary/20 to-cyber-secondary/20 border border-cyber-primary/30 text-cyber-primary font-medium text-sm glow-primary backdrop-blur-sm">
                <Sparkles size={16} className="mr-2 animate-neon-flicker" />
                <span className="font-cyber">{brandInfo.tagline}</span>
              </div>
              
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
                <span className="text-white font-cyber">The Future is </span>
                <span className="block holographic font-cyber text-glow-primary animate-neon-flicker">
                  HERE
                </span>
                <span className="block text-3xl md:text-4xl lg:text-5xl text-cyber-primary font-cyber mt-4">
                  Introducing OKAMI X1 Pro
                </span>
              </h1>
              
              <p className="text-xl text-cyber-text-secondary max-w-2xl">
                <span className="text-cyber-accent">Revolutionary</span> AI-powered photography, 
                <span className="text-cyber-secondary"> quantum-fast</span> processing, and 
                <span className="text-cyber-primary"> holographic</span> display technology.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button className="btn-cyber px-8 py-4 rounded-lg text-lg font-semibold transition-all duration-300 hover:scale-105 group">
                <Zap size={20} className="mr-2 group-hover:animate-pulse" />
                {heroData.ctaText}
                <ArrowRight size={20} className="ml-2 group-hover:translate-x-1 transition-transform duration-300" />
              </Button>
              
              <Button className="bg-transparent border-2 border-cyber-secondary text-cyber-secondary hover:bg-cyber-secondary/10 px-8 py-4 rounded-lg text-lg font-semibold transition-all duration-300 hover:scale-105 hover:shadow-lg hover:glow-secondary group">
                <Play size={20} className="mr-2 group-hover:animate-pulse" />
                Watch Demo
              </Button>
            </div>

            {/* Tech Specs Preview */}
            <div className="grid grid-cols-3 gap-6 pt-8">
              <div className="text-center glass-cyber rounded-lg p-4">
                <div className="text-2xl font-bold text-cyber-primary font-cyber">108MP</div>
                <div className="text-sm text-cyber-text-secondary">AI Camera</div>
              </div>
              <div className="text-center glass-cyber rounded-lg p-4">
                <div className="text-2xl font-bold text-cyber-accent font-cyber">5000mAh</div>
                <div className="text-sm text-cyber-text-secondary">Quantum Battery</div>
              </div>
              <div className="text-center glass-cyber rounded-lg p-4">
                <div className="text-2xl font-bold text-cyber-secondary font-cyber">120Hz</div>
                <div className="text-sm text-cyber-text-secondary">Holodisplay</div>
              </div>
            </div>
          </div>

          {/* 3D Cyberpunk Phone Display */}
          <div className="relative flex justify-center lg:justify-end">
            <div className="relative w-80 h-[600px]">
              <div
                ref={phoneRef}
                className="relative w-full h-full transition-all duration-300 ease-out transform-gpu"
                style={{ transformStyle: 'preserve-3d' }}
              >
                {/* Phone Frame */}
                <div className="absolute inset-0 bg-gradient-to-b from-cyber-dark-light via-cyber-dark-accent to-cyber-dark rounded-[3rem] shadow-2xl overflow-hidden border border-cyber-primary/30 glow-primary">
                  
                  {/* Phone Screen */}
                  <div className="absolute inset-4 bg-cyber-dark rounded-[2.5rem] overflow-hidden border border-cyber-primary/20">
                    <div className="absolute inset-0 bg-gradient-to-br from-cyber-primary/20 via-cyber-purple/20 to-cyber-secondary/20">
                      {/* Holographic Interface */}
                      <div className="absolute inset-0 opacity-80">
                        <div className="absolute top-8 left-8 right-8 h-20 bg-gradient-to-r from-cyber-primary/30 to-cyber-secondary/30 rounded-lg border border-cyber-primary/40 backdrop-blur-sm">
                          <div className="p-4">
                            <div className="w-16 h-3 bg-cyber-accent rounded mb-2"></div>
                            <div className="w-24 h-2 bg-cyber-primary/60 rounded"></div>
                          </div>
                        </div>
                        
                        {/* Floating UI Elements */}
                        <div className="absolute top-32 left-8 w-12 h-12 bg-cyber-secondary/40 rounded-full border border-cyber-secondary/60 animate-float"></div>
                        <div className="absolute top-40 right-8 w-16 h-8 bg-cyber-accent/40 rounded border border-cyber-accent/60 animate-float" style={{animationDelay: '0.5s'}}></div>
                        <div className="absolute bottom-32 left-1/2 transform -translate-x-1/2 w-20 h-20 bg-cyber-primary/30 rounded-lg border border-cyber-primary/50 animate-pulse-glow"></div>
                      </div>
                    </div>
                    
                    {/* Dynamic Island */}
                    <div className="absolute top-4 left-1/2 transform -translate-x-1/2 w-32 h-6 bg-cyber-dark rounded-full border border-cyber-primary/30 glow-primary animate-neon-flicker"></div>
                  </div>
                  
                  {/* Phone Frame Highlights */}
                  <div className="absolute inset-0 rounded-[3rem] bg-gradient-to-r from-transparent via-cyber-primary/30 to-transparent opacity-50"></div>
                  
                  {/* Holographic Overlay */}
                  <div className="absolute inset-0 rounded-[3rem] bg-gradient-to-br from-cyber-primary/10 via-transparent to-cyber-secondary/10 animate-gradient"></div>
                </div>

                {/* Floating Cyber Elements */}
                <div className="absolute -z-10 inset-0">
                  <div className="absolute top-10 -left-10 w-20 h-20 bg-cyber-primary/40 rounded-lg border border-cyber-primary/60 blur-sm animate-float rotate-45"></div>
                  <div className="absolute bottom-20 -right-10 w-16 h-16 bg-cyber-secondary/40 rounded-full border border-cyber-secondary/60 blur-sm animate-float" style={{animationDelay: '1s'}}></div>
                  <div className="absolute top-1/2 -left-20 w-12 h-12 bg-cyber-accent/40 rounded-full border border-cyber-accent/60 blur-sm animate-float" style={{animationDelay: '2s'}}></div>
                  
                  {/* Data Streams */}
                  <div className="absolute top-0 left-1/2 w-px h-full bg-gradient-to-b from-cyber-primary/0 via-cyber-primary/60 to-cyber-primary/0 animate-pulse"></div>
                  <div className="absolute top-1/2 left-0 w-full h-px bg-gradient-to-r from-cyber-secondary/0 via-cyber-secondary/60 to-cyber-secondary/0 animate-pulse" style={{animationDelay: '1s'}}></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Cyber Grid Overlay */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-cyber-dark to-transparent pointer-events-none"></div>
    </section>
  );
};

export default HeroSection;
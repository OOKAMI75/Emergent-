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
    <section className="hero-section relative min-h-screen flex items-center justify-center overflow-hidden glass-pattern">
      {/* Animated Background Elements */}
      <div ref={bgRef} className="parallax-bg absolute inset-0 overflow-hidden">
        {/* Floating Glass Orbs */}
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-indigo-400/20 to-purple-400/20 rounded-full blur-3xl animate-float"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-br from-pink-400/20 to-blue-400/20 rounded-full blur-3xl animate-float" style={{animationDelay: '1s'}}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-br from-purple-400/10 to-indigo-400/10 rounded-full blur-3xl animate-gentle-pulse"></div>
        
        {/* Floating Geometric Shapes */}
        {Array.from({ length: 15 }).map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-white/30 rounded-full animate-float animate-glass-breathe"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 4}s`,
              animationDuration: `${4 + Math.random() * 2}s`
            }}
          />
        ))}
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8 py-20 z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="text-center lg:text-left space-y-8">
            <div className="space-y-6">
              <div className="inline-flex items-center px-6 py-3 rounded-full glass-card border border-white/20 text-glass-primary font-medium text-sm soft-glow backdrop-blur-sm">
                <Sparkles size={16} className="mr-2 animate-glass-breathe" />
                <span className="font-glass">{brandInfo.tagline}</span>
              </div>
              
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
                <span className="text-glass-primary font-glass">The Future is </span>
                <span className="block gradient-text font-glass animate-shimmer">
                  HERE
                </span>
                <span className="block text-3xl md:text-4xl lg:text-5xl text-indigo-600 font-glass mt-4">
                  Introducing OKAMI X1 Pro
                </span>
              </h1>
              
              <p className="text-xl text-glass-secondary max-w-2xl">
                <span className="text-emerald-600">Revolutionary</span> AI-powered photography, 
                <span className="text-purple-600"> quantum-fast</span> processing, and 
                <span className="text-blue-600"> holographic</span> display technology.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button className="glass-button-primary px-8 py-4 rounded-2xl text-lg font-semibold transition-all duration-300 hover:scale-105 group font-glass">
                <Zap size={20} className="mr-2 group-hover:animate-pulse" />
                {heroData.ctaText}
                <ArrowRight size={20} className="ml-2 group-hover:translate-x-1 transition-transform duration-300" />
              </Button>
              
              <Button className="glass-button text-glass-primary hover:text-indigo-600 px-8 py-4 rounded-2xl text-lg font-semibold transition-all duration-300 hover:scale-105 group font-glass">
                <Play size={20} className="mr-2 group-hover:animate-pulse" />
                Watch Demo
              </Button>
            </div>

            {/* Tech Specs Preview */}
            <div className="grid grid-cols-3 gap-6 pt-8">
              <div className="text-center glass-card rounded-2xl p-4 soft-glow">
                <div className="text-2xl font-bold text-indigo-600 font-glass">108MP</div>
                <div className="text-sm text-glass-secondary">AI Camera</div>
              </div>
              <div className="text-center glass-card rounded-2xl p-4 soft-glow">
                <div className="text-2xl font-bold text-emerald-600 font-glass">5000mAh</div>
                <div className="text-sm text-glass-secondary">Quantum Battery</div>
              </div>
              <div className="text-center glass-card rounded-2xl p-4 soft-glow">
                <div className="text-2xl font-bold text-purple-600 font-glass">120Hz</div>
                <div className="text-sm text-glass-secondary">Display</div>
              </div>
            </div>
          </div>

          {/* 3D Glass Phone Display */}
          <div className="relative flex justify-center lg:justify-end">
            <div className="relative w-80 h-[600px]">
              <div
                ref={phoneRef}
                className="relative w-full h-full transition-all duration-300 ease-out transform-gpu"
                style={{ transformStyle: 'preserve-3d' }}
              >
                {/* Phone Frame */}
                <div className="absolute inset-0 glass-card rounded-[3rem] shadow-2xl overflow-hidden border border-white/30 soft-glow">
                  
                  {/* Phone Screen */}
                  <div className="absolute inset-4 bg-gradient-to-br from-slate-900 to-slate-800 rounded-[2.5rem] overflow-hidden border border-white/20">
                    <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/20 via-purple-500/20 to-pink-500/20">
                      {/* Glass Interface */}
                      <div className="absolute inset-0 opacity-90">
                        <div className="absolute top-8 left-8 right-8 h-20 glass-card rounded-2xl border border-white/30 backdrop-blur-sm">
                          <div className="p-4">
                            <div className="w-16 h-3 bg-gradient-to-r from-indigo-400 to-purple-400 rounded mb-2"></div>
                            <div className="w-24 h-2 bg-gradient-to-r from-blue-400 to-indigo-400 rounded"></div>
                          </div>
                        </div>
                        
                        {/* Floating UI Elements */}
                        <div className="absolute top-32 left-8 w-12 h-12 glass-card rounded-full border border-white/30 animate-float"></div>
                        <div className="absolute top-40 right-8 w-16 h-8 glass-card rounded-xl border border-white/30 animate-float" style={{animationDelay: '0.5s'}}></div>
                        <div className="absolute bottom-32 left-1/2 transform -translate-x-1/2 w-20 h-20 glass-card rounded-2xl border border-white/30 animate-gentle-pulse"></div>
                      </div>
                    </div>
                    
                    {/* Dynamic Island */}
                    <div className="absolute top-4 left-1/2 transform -translate-x-1/2 w-32 h-6 bg-slate-900 rounded-full border border-white/20 soft-glow animate-glass-breathe"></div>
                  </div>
                  
                  {/* Phone Frame Highlights */}
                  <div className="absolute inset-0 rounded-[3rem] bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-50"></div>
                  
                  {/* Glass Overlay */}
                  <div className="absolute inset-0 rounded-[3rem] bg-gradient-to-br from-white/10 via-transparent to-indigo-500/10 animate-gradient"></div>
                </div>

                {/* Floating Glass Elements */}
                <div className="absolute -z-10 inset-0">
                  <div className="absolute top-10 -left-10 w-20 h-20 glass-card rounded-2xl border border-white/30 blur-sm animate-float rotate-45"></div>
                  <div className="absolute bottom-20 -right-10 w-16 h-16 glass-card rounded-full border border-white/30 blur-sm animate-float" style={{animationDelay: '1s'}}></div>
                  <div className="absolute top-1/2 -left-20 w-12 h-12 glass-card rounded-full border border-white/30 blur-sm animate-float" style={{animationDelay: '2s'}}></div>
                  
                  {/* Soft Light Beams */}
                  <div className="absolute top-0 left-1/2 w-px h-full bg-gradient-to-b from-indigo-400/0 via-indigo-400/40 to-indigo-400/0 animate-pulse"></div>
                  <div className="absolute top-1/2 left-0 w-full h-px bg-gradient-to-r from-purple-400/0 via-purple-400/40 to-purple-400/0 animate-pulse" style={{animationDelay: '1s'}}></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Glass Gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white/10 to-transparent pointer-events-none backdrop-blur-sm"></div>
    </section>
  );
};

export default HeroSection;
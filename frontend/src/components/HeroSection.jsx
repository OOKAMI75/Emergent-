import React, { useEffect, useRef } from "react";
import { Button } from "./ui/button";
import { ArrowRight, Sparkles } from "lucide-react";
import { heroData, brandInfo } from "../data/mock";

const HeroSection = () => {
  const phoneRef = useRef(null);

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!phoneRef.current) return;
      
      const rect = phoneRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      
      const deltaX = (e.clientX - centerX) * 0.02;
      const deltaY = (e.clientY - centerY) * 0.02;
      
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

    const heroElement = document.querySelector('.hero-section');
    if (heroElement) {
      heroElement.addEventListener('mousemove', handleMouseMove);
      heroElement.addEventListener('mouseleave', handleMouseLeave);
    }

    return () => {
      if (heroElement) {
        heroElement.removeEventListener('mousemove', handleMouseMove);
        heroElement.removeEventListener('mouseleave', handleMouseLeave);
      }
    };
  }, []);

  return (
    <section className="hero-section relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-okami-cream via-white to-okami-cream/80">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-okami-accent/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-okami-accent/5 rounded-full blur-3xl animate-ping"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="text-center lg:text-left space-y-8">
            <div className="space-y-4">
              <div className="inline-flex items-center px-4 py-2 rounded-full bg-okami-accent/10 text-okami-accent font-medium text-sm">
                <Sparkles size={16} className="mr-2" />
                {brandInfo.tagline}
              </div>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-okami-dark leading-tight">
                {heroData.title}
                <span className="block text-okami-accent">
                  {heroData.subtitle}
                </span>
              </h1>
              <p className="text-xl text-okami-text-subtle max-w-2xl">
                {heroData.description}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button className="bg-okami-accent hover:bg-okami-accent/90 text-white px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-okami-accent/25 group">
                {heroData.ctaText}
                <ArrowRight size={20} className="ml-2 group-hover:translate-x-1 transition-transform duration-300" />
              </Button>
              <Button variant="outline" className="border-okami-accent text-okami-accent hover:bg-okami-accent hover:text-white px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300 hover:scale-105">
                Watch Video
              </Button>
            </div>
          </div>

          {/* 3D Phone Display */}
          <div className="relative flex justify-center lg:justify-end">
            <div className="relative w-80 h-[600px]">
              <div
                ref={phoneRef}
                className="relative w-full h-full transition-all duration-300 ease-out transform-gpu"
                style={{ transformStyle: 'preserve-3d' }}
              >
                <div className="absolute inset-0 bg-gradient-to-b from-gray-900 via-gray-800 to-black rounded-[3rem] shadow-2xl overflow-hidden">
                  {/* Phone Screen */}
                  <div className="absolute inset-4 bg-black rounded-[2.5rem] overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-600 via-purple-600 to-blue-800">
                      <div className="absolute inset-0 opacity-50">
                        <img 
                          src="https://images.unsplash.com/photo-1614680376573-df3480f0c6ff?w=400&h=800&fit=crop"
                          alt="Phone Interface"
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </div>
                    {/* Dynamic Island */}
                    <div className="absolute top-4 left-1/2 transform -translate-x-1/2 w-32 h-6 bg-black rounded-full"></div>
                  </div>
                  
                  {/* Phone Frame Highlights */}
                  <div className="absolute inset-0 rounded-[3rem] bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-30"></div>
                </div>

                {/* Floating Elements */}
                <div className="absolute -z-10 inset-0">
                  <div className="absolute top-10 -left-10 w-20 h-20 bg-okami-accent/20 rounded-full blur-xl animate-float"></div>
                  <div className="absolute bottom-20 -right-10 w-16 h-16 bg-blue-500/20 rounded-full blur-xl animate-float delay-500"></div>
                  <div className="absolute top-1/2 -left-20 w-12 h-12 bg-purple-500/20 rounded-full blur-xl animate-float delay-1000"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
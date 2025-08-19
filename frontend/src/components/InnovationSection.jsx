import React, { useEffect, useRef } from "react";
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { Sparkles, Zap, Shield, Cpu, Atom } from "lucide-react";
import { innovations, specifications } from "../data/mock";

const InnovationSection = () => {
  const sectionRef = useRef(null);
  const specCardRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.pageYOffset;
      
      // Parallax for background
      if (sectionRef.current) {
        const rate = scrolled * -0.2;
        sectionRef.current.style.transform = `translateY(${rate}px)`;
      }

      // Spec card parallax
      if (specCardRef.current) {
        const rate = scrolled * 0.1;
        specCardRef.current.style.transform = `translateY(${-rate}px) rotateY(5deg)`;
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const getInnovationIcon = (index) => {
    const icons = [Sparkles, Shield, Zap, Cpu, Atom];
    const Icon = icons[index] || Sparkles;
    return <Icon size={24} />;
  };

  return (
    <section id="innovation" className="py-20 bg-gradient-to-br from-white/50 to-gray-100/50 relative overflow-hidden">
      {/* Parallax Background */}
      <div ref={sectionRef} className="absolute inset-0 glass-pattern opacity-10"></div>
      
      {/* Floating Elements */}
      <div className="absolute top-20 right-10 w-6 h-6 bg-red-400/40 rounded-full animate-float opacity-60"></div>
      <div className="absolute bottom-20 left-20 w-4 h-4 bg-gray-400/40 rounded-full animate-float opacity-50" style={{animationDelay: '1s'}}></div>
      <div className="absolute top-1/2 right-1/4 w-3 h-3 bg-white/60 rounded-full animate-float opacity-40" style={{animationDelay: '2s'}}></div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <Badge className="glass-card text-red-600 border border-white/30 mb-6 font-glass px-4 py-2">
            <Atom size={16} className="mr-2 animate-spin" style={{animationDuration: '8s'}} />
            INNOVATION LAB
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold text-glass-primary mb-6 font-glass">
            Tomorrow's <span className="gradient-text">Technology</span>
          </h2>
          <p className="text-xl text-glass-secondary max-w-3xl mx-auto">
            Discover the <span className="text-red-600">breakthrough</span> innovations that power the 
            <span className="text-gray-600"> future</span> of mobile technology.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Innovations */}
          <div className="space-y-8">
            {innovations.map((innovation, index) => (
              <div
                key={index}
                className="group flex items-start space-x-6 p-6 rounded-2xl glass-card border border-white/20 hover:border-white/50 soft-glow transition-all duration-300 transform hover:scale-105 glass-hover"
              >
                {/* Icon */}
                <div className="flex-shrink-0 w-16 h-16 bg-gradient-to-br from-red-400/20 to-gray-400/20 text-red-600 rounded-full flex items-center justify-center group-hover:bg-gradient-to-br group-hover:from-red-400/40 group-hover:to-gray-400/40 group-hover:text-white transition-all duration-300 border border-white/30 relative">
                  <div className="relative z-10">
                    {getInnovationIcon(index)}
                  </div>
                  <div className="absolute inset-0 bg-red-400/20 rounded-full blur-lg group-hover:blur-xl transition-all duration-300"></div>
                </div>

                {/* Content */}
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-glass-primary mb-3 group-hover:text-red-600 transition-colors duration-300 font-glass">
                    {innovation.title}
                  </h3>
                  <p className="text-glass-secondary leading-relaxed group-hover:text-glass-primary transition-colors duration-300">
                    {innovation.description}
                  </p>
                  
                  {/* Hover Line Effect */}
                  <div className="mt-4 w-0 h-0.5 bg-gradient-to-r from-red-500 to-gray-500 group-hover:w-full transition-all duration-500"></div>
                </div>
              </div>
            ))}
          </div>

          {/* Specifications Card */}
          <Card 
            ref={specCardRef}
            className="bg-gradient-to-br from-red-500/20 via-gray-500/10 to-white/20 text-glass-primary border-0 shadow-2xl relative overflow-hidden backdrop-blur-xl"
            style={{ transform: 'perspective(1000px) rotateY(5deg)' }}
          >
            <CardContent className="p-8 relative z-10">
              {/* Background Effects */}
              <div className="absolute inset-0 bg-gradient-to-br from-red-400/10 via-transparent to-gray-400/10 animate-gradient"></div>
              
              {/* Header */}
              <div className="text-center mb-8">
                <Badge className="glass-card text-red-600 border border-white/40 mb-4 font-glass px-3 py-1">
                  <Cpu size={16} className="mr-2" />
                  FLAGSHIP SPECS
                </Badge>
                <h3 className="text-2xl font-bold font-glass text-red-600">
                  OKAMI X1 Pro Specifications
                </h3>
              </div>

              {/* Specs */}
              <div className="space-y-4 relative z-10">
                {Object.entries(specifications["OKAMI X1 Pro"]).map(([key, value], index) => (
                  <div key={key} className="flex justify-between items-start py-4 border-b border-white/20 last:border-b-0 group">
                    <span className="font-semibold text-glass-secondary capitalize font-glass text-sm">
                      {key.replace(/([A-Z])/g, ' $1').trim().toUpperCase()}:
                    </span>
                    <span className="text-right text-glass-primary font-medium max-w-[60%] group-hover:text-red-600 transition-colors duration-300">
                      {value}
                    </span>
                  </div>
                ))}
              </div>

              {/* Corner Decorations */}
              <div className="absolute top-4 left-4 w-6 h-6 border-l-2 border-t-2 border-red-400/60 animate-pulse"></div>
              <div className="absolute top-4 right-4 w-6 h-6 border-r-2 border-t-2 border-gray-400/60 animate-pulse"></div>
              <div className="absolute bottom-4 left-4 w-6 h-6 border-l-2 border-b-2 border-white/60 animate-pulse"></div>
              <div className="absolute bottom-4 right-4 w-6 h-6 border-r-2 border-b-2 border-red-400/60 animate-pulse"></div>
              
              {/* Glass Overlay */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-30 transform -skew-x-12 animate-shimmer"></div>
            </CardContent>
          </Card>
        </div>

        {/* Tech Stats */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { value: "108MP", label: "Camera Resolution", color: "text-red-600" },
            { value: "3nm", label: "Process Technology", color: "text-gray-600" },
            { value: "5000mAh", label: "Battery Capacity", color: "text-red-500" },
            { value: "120Hz", label: "Refresh Rate", color: "text-gray-500" }
          ].map((stat, index) => (
            <div key={index} className="text-center glass-card p-6 rounded-lg border border-white/20 hover:border-white/50 transition-all duration-300 hover:scale-105 soft-glow group glass-hover">
              <div className={`text-3xl md:text-4xl font-bold ${stat.color} mb-2 font-glass group-hover:animate-pulse`}>
                {stat.value}
              </div>
              <div className="text-glass-secondary font-medium group-hover:text-glass-primary transition-colors duration-300">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default InnovationSection;
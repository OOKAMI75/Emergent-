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
    <section id="innovation" className="py-20 bg-cyber-dark relative overflow-hidden">
      {/* Parallax Background */}
      <div ref={sectionRef} className="absolute inset-0 cyber-grid opacity-10"></div>
      
      {/* Cyber Effects */}
      <div className="absolute top-1/4 left-0 w-full h-px bg-gradient-to-r from-transparent via-cyber-primary to-transparent animate-cyber-scan"></div>
      <div className="absolute top-3/4 left-0 w-full h-px bg-gradient-to-r from-transparent via-cyber-accent to-transparent animate-cyber-scan" style={{animationDelay: '1.5s'}}></div>
      <div className="absolute top-0 right-0 w-px h-full bg-gradient-to-b from-transparent via-cyber-secondary to-transparent animate-pulse"></div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <Badge className="bg-cyber-accent/20 text-cyber-accent border border-cyber-accent/30 mb-6 font-cyber">
            <Atom size={16} className="mr-2 animate-spin" style={{animationDuration: '8s'}} />
            INNOVATION LAB
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 font-cyber">
            Tomorrow's <span className="holographic">Technology</span>
          </h2>
          <p className="text-xl text-cyber-text-secondary max-w-3xl mx-auto">
            Discover the <span className="text-cyber-primary">breakthrough</span> innovations that power the 
            <span className="text-cyber-accent"> future</span> of mobile technology.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Innovations */}
          <div className="space-y-8">
            {innovations.map((innovation, index) => (
              <div
                key={index}
                className="group flex items-start space-x-6 p-6 rounded-2xl glass-cyber border border-cyber-primary/20 hover:border-cyber-primary/50 hover:glow-primary transition-all duration-300 transform hover:scale-105"
              >
                {/* Icon */}
                <div className="flex-shrink-0 w-16 h-16 bg-gradient-to-br from-cyber-primary/20 to-cyber-secondary/20 text-cyber-primary rounded-full flex items-center justify-center group-hover:bg-gradient-to-br group-hover:from-cyber-primary/40 group-hover:to-cyber-secondary/40 group-hover:text-white transition-all duration-300 border border-cyber-primary/30 relative">
                  <div className="relative z-10">
                    {getInnovationIcon(index)}
                  </div>
                  <div className="absolute inset-0 bg-cyber-primary/20 rounded-full blur-lg group-hover:blur-xl transition-all duration-300"></div>
                </div>

                {/* Content */}
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-cyber-primary transition-colors duration-300 font-cyber">
                    {innovation.title}
                  </h3>
                  <p className="text-cyber-text-secondary leading-relaxed group-hover:text-white transition-colors duration-300">
                    {innovation.description}
                  </p>
                  
                  {/* Hover Line Effect */}
                  <div className="mt-4 w-0 h-0.5 bg-gradient-to-r from-cyber-primary to-cyber-secondary group-hover:w-full transition-all duration-500"></div>
                </div>
              </div>
            ))}
          </div>

          {/* Specifications Card */}
          <Card 
            ref={specCardRef}
            className="bg-gradient-to-br from-cyber-primary/20 via-cyber-dark-accent to-cyber-secondary/20 text-white border-0 shadow-2xl relative overflow-hidden backdrop-blur-xl"
            style={{ transform: 'perspective(1000px) rotateY(5deg)' }}
          >
            <CardContent className="p-8 relative z-10">
              {/* Background Effects */}
              <div className="absolute inset-0 bg-gradient-to-br from-cyber-primary/10 via-transparent to-cyber-secondary/10 animate-gradient"></div>
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-cyber-primary via-cyber-accent to-cyber-secondary animate-cyber-scan"></div>
              
              {/* Header */}
              <div className="text-center mb-8">
                <Badge className="bg-cyber-primary/20 text-cyber-primary border border-cyber-primary/40 mb-4 font-cyber">
                  <Cpu size={16} className="mr-2" />
                  FLAGSHIP SPECS
                </Badge>
                <h3 className="text-2xl font-bold font-cyber text-glow-primary">
                  OKAMI X1 Pro Specifications
                </h3>
              </div>

              {/* Specs */}
              <div className="space-y-4 relative z-10">
                {Object.entries(specifications["OKAMI X1 Pro"]).map(([key, value], index) => (
                  <div key={key} className="flex justify-between items-start py-4 border-b border-cyber-primary/20 last:border-b-0 group">
                    <span className="font-semibold text-cyber-text-secondary capitalize font-cyber text-sm">
                      {key.replace(/([A-Z])/g, ' $1').trim().toUpperCase()}:
                    </span>
                    <span className="text-right text-white font-medium max-w-[60%] group-hover:text-cyber-primary transition-colors duration-300">
                      {value}
                    </span>
                  </div>
                ))}
              </div>

              {/* Corner Decorations */}
              <div className="absolute top-4 left-4 w-6 h-6 border-l-2 border-t-2 border-cyber-primary animate-pulse"></div>
              <div className="absolute top-4 right-4 w-6 h-6 border-r-2 border-t-2 border-cyber-secondary animate-pulse"></div>
              <div className="absolute bottom-4 left-4 w-6 h-6 border-l-2 border-b-2 border-cyber-accent animate-pulse"></div>
              <div className="absolute bottom-4 right-4 w-6 h-6 border-r-2 border-b-2 border-cyber-primary animate-pulse"></div>
              
              {/* Holographic Overlay */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-cyber-primary/10 to-transparent opacity-30 transform -skew-x-12 animate-cyber-scan"></div>
            </CardContent>
          </Card>
        </div>

        {/* Tech Stats */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { value: "108MP", label: "Camera Resolution", color: "text-cyber-primary" },
            { value: "3nm", label: "Process Technology", color: "text-cyber-secondary" },
            { value: "5000mAh", label: "Battery Capacity", color: "text-cyber-accent" },
            { value: "120Hz", label: "Refresh Rate", color: "text-cyber-purple" }
          ].map((stat, index) => (
            <div key={index} className="text-center glass-cyber p-6 rounded-lg border border-cyber-primary/20 hover:border-cyber-primary/50 transition-all duration-300 hover:scale-105 hover:glow-primary group">
              <div className={`text-3xl md:text-4xl font-bold ${stat.color} mb-2 font-cyber text-glow-primary group-hover:animate-pulse`}>
                {stat.value}
              </div>
              <div className="text-cyber-text-secondary font-medium group-hover:text-white transition-colors duration-300">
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
import React, { useEffect, useRef } from "react";
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import * as LucideIcons from "lucide-react";
import { features } from "../data/mock";

const FeaturesSection = () => {
  const sectionRef = useRef(null);
  const cardsRef = useRef([]);

  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.pageYOffset;
      
      // Parallax for background
      if (sectionRef.current) {
        const rate = scrolled * 0.3;
        sectionRef.current.style.transform = `translateY(${rate}px)`;
      }

      // Staggered parallax for cards
      cardsRef.current.forEach((card, index) => {
        if (card) {
          const rate = scrolled * (0.1 + index * 0.02);
          card.style.transform = `translateY(${-rate}px)`;
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const getIcon = (iconName) => {
    const Icon = LucideIcons[iconName];
    return Icon ? <Icon size={32} /> : <LucideIcons.Smartphone size={32} />;
  };

  return (
    <section id="features" className="py-20 bg-cyber-dark-light relative overflow-hidden">
      {/* Parallax Background */}
      <div ref={sectionRef} className="absolute inset-0 cyber-grid opacity-20"></div>
      
      {/* Cyber Effects */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-cyber-accent to-transparent animate-cyber-scan"></div>
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-cyber-secondary to-transparent animate-cyber-scan" style={{animationDelay: '2s'}}></div>
      
      {/* Floating Elements */}
      <div className="absolute top-20 left-10 w-4 h-4 bg-cyber-primary rounded-full animate-float opacity-60"></div>
      <div className="absolute top-40 right-20 w-6 h-6 bg-cyber-secondary rounded-full animate-float opacity-40" style={{animationDelay: '1s'}}></div>
      <div className="absolute bottom-40 left-1/4 w-3 h-3 bg-cyber-accent rounded-full animate-float opacity-50" style={{animationDelay: '2s'}}></div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <Badge className="bg-cyber-secondary/20 text-cyber-secondary border border-cyber-secondary/30 mb-6 font-cyber">
            <LucideIcons.Zap size={16} className="mr-2 animate-pulse" />
            REVOLUTIONARY FEATURES
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 font-cyber">
            Next-Gen <span className="holographic">Technology</span>
          </h2>
          <p className="text-xl text-cyber-text-secondary max-w-3xl mx-auto">
            Experience <span className="text-cyber-primary">cutting-edge</span> technology designed to 
            <span className="text-cyber-accent"> enhance</span> every aspect of your digital life.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card
              key={feature.id}
              ref={(el) => (cardsRef.current[index] = el)}
              className="group glass-card-cyber border border-cyber-primary/20 hover:border-cyber-primary/50 transition-all duration-500 hover:scale-105 transform-gpu hover:glow-primary"
            >
              <CardContent className="p-8 text-center relative overflow-hidden">
                {/* Card Background Effects */}
                <div className="absolute inset-0 bg-gradient-to-br from-cyber-primary/5 via-transparent to-cyber-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                {/* Corner Decorations */}
                <div className="absolute top-2 left-2 w-4 h-4 border-l-2 border-t-2 border-cyber-primary/30 group-hover:border-cyber-primary transition-colors duration-300"></div>
                <div className="absolute top-2 right-2 w-4 h-4 border-r-2 border-t-2 border-cyber-secondary/30 group-hover:border-cyber-secondary transition-colors duration-300"></div>
                
                {/* Icon */}
                <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-cyber-primary/20 to-cyber-secondary/20 text-cyber-primary rounded-full mb-6 group-hover:bg-gradient-to-br group-hover:from-cyber-primary/40 group-hover:to-cyber-secondary/40 group-hover:text-white transition-all duration-300 group-hover:scale-110 border border-cyber-primary/30 group-hover:glow-primary relative">
                  <div className="relative z-10">
                    {getIcon(feature.icon)}
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-r from-cyber-primary/20 to-cyber-secondary/20 rounded-full blur-lg group-hover:blur-xl transition-all duration-300"></div>
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-white mb-4 group-hover:text-cyber-primary transition-colors duration-300 font-cyber relative z-10">
                  {feature.title}
                </h3>
                <p className="text-cyber-text-secondary leading-relaxed group-hover:text-white transition-colors duration-300 relative z-10">
                  {feature.description}
                </p>

                {/* Hover Line Effect */}
                <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-cyber-primary to-cyber-secondary group-hover:w-full transition-all duration-500"></div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <div className="inline-flex items-center px-8 py-4 glass-cyber rounded-full shadow-lg border border-cyber-primary/30 hover:border-cyber-primary/50 transition-all duration-300 hover:scale-105 hover:glow-primary group cursor-pointer">
            <span className="text-cyber-text-secondary mr-3 font-cyber">WANT TO SEE MORE?</span>
            <span className="text-cyber-primary font-semibold hover:text-cyber-accent transition-colors duration-300 font-cyber group-hover:text-glow-primary">
              VIEW ALL FEATURES →
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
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
    <section id="features" className="py-20 bg-gradient-to-br from-gray-50/50 to-white/50 relative overflow-hidden">
      {/* Parallax Background */}
      <div ref={sectionRef} className="absolute inset-0 glass-pattern opacity-20"></div>
      
      {/* Floating Elements */}
      <div className="absolute top-20 left-10 w-4 h-4 bg-red-400/60 rounded-full animate-float opacity-60"></div>
      <div className="absolute top-40 right-20 w-6 h-6 bg-gray-400/60 rounded-full animate-float opacity-40" style={{animationDelay: '1s'}}></div>
      <div className="absolute bottom-40 left-1/4 w-3 h-3 bg-white/60 rounded-full animate-float opacity-50" style={{animationDelay: '2s'}}></div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <Badge className="glass-card text-red-600 border border-white/30 mb-6 font-glass px-4 py-2">
            <LucideIcons.Zap size={16} className="mr-2 animate-pulse" />
            REVOLUTIONARY FEATURES
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold text-glass-primary mb-6 font-glass">
            Next-Gen <span className="gradient-text">Technology</span>
          </h2>
          <p className="text-xl text-glass-secondary max-w-3xl mx-auto">
            Experience <span className="text-red-600">cutting-edge</span> technology designed to 
            <span className="text-gray-600"> enhance</span> every aspect of your digital life.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card
              key={feature.id}
              ref={(el) => (cardsRef.current[index] = el)}
              className="group glass-card border border-white/20 hover:border-white/50 transition-all duration-500 hover:scale-105 transform-gpu soft-glow glass-hover"
            >
              <CardContent className="p-8 text-center relative overflow-hidden">
                {/* Card Background Effects */}
                <div className="absolute inset-0 bg-gradient-to-br from-red-400/5 via-transparent to-gray-400/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                {/* Corner Decorations */}
                <div className="absolute top-2 left-2 w-4 h-4 border-l-2 border-t-2 border-white/30 group-hover:border-red-400/60 transition-colors duration-300"></div>
                <div className="absolute top-2 right-2 w-4 h-4 border-r-2 border-t-2 border-white/30 group-hover:border-gray-400/60 transition-colors duration-300"></div>
                
                {/* Icon */}
                <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-red-400/20 to-gray-400/20 text-red-600 rounded-full mb-6 group-hover:bg-gradient-to-br group-hover:from-red-400/40 group-hover:to-gray-400/40 group-hover:text-white transition-all duration-300 group-hover:scale-110 border border-white/30 soft-glow relative">
                  <div className="relative z-10">
                    {getIcon(feature.icon)}
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-r from-red-400/20 to-gray-400/20 rounded-full blur-lg group-hover:blur-xl transition-all duration-300"></div>
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-glass-primary mb-4 group-hover:text-red-600 transition-colors duration-300 font-glass relative z-10">
                  {feature.title}
                </h3>
                <p className="text-glass-secondary leading-relaxed group-hover:text-glass-primary transition-colors duration-300 relative z-10">
                  {feature.description}
                </p>

                {/* Hover Line Effect */}
                <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-red-500 to-gray-500 group-hover:w-full transition-all duration-500"></div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <div className="inline-flex items-center px-8 py-4 glass-card rounded-full shadow-lg border border-white/30 hover:border-white/50 transition-all duration-300 hover:scale-105 soft-glow group cursor-pointer">
            <span className="text-glass-secondary mr-3 font-glass">WANT TO SEE MORE?</span>
            <span className="text-red-600 font-semibold hover:text-gray-600 transition-colors duration-300 font-glass">
              VIEW ALL FEATURES →
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
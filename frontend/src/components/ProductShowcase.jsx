import React, { useState, useEffect, useRef } from "react";
import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { ChevronLeft, ChevronRight, Zap, Star } from "lucide-react";
import { phoneModels } from "../data/mock";

const ProductShowcase = () => {
  const [selectedModel, setSelectedModel] = useState(0);
  const sectionRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;
      const scrolled = window.pageYOffset;
      const rate = scrolled * -0.2;
      sectionRef.current.style.transform = `translateY(${rate}px)`;
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section id="products" className="py-20 bg-cyber-dark relative overflow-hidden">
      {/* Parallax Background */}
      <div ref={sectionRef} className="absolute inset-0 cyber-grid opacity-30"></div>
      
      {/* Cyber Effects */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-cyber-primary to-transparent animate-cyber-scan"></div>
      <div className="absolute top-1/4 right-0 w-1 h-full bg-gradient-to-b from-transparent via-cyber-secondary to-transparent animate-pulse"></div>
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <Badge className="bg-cyber-accent/20 text-cyber-accent border border-cyber-accent/30 mb-6 font-cyber">
            <Star size={16} className="mr-2" />
            PRODUCT LINEUP
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 font-cyber">
            Our <span className="holographic">Cyber</span> Collection
          </h2>
          <p className="text-xl text-cyber-text-secondary max-w-3xl mx-auto">
            Choose from our <span className="text-cyber-primary">revolutionary</span> smartphone collection, 
            each designed to <span className="text-cyber-accent">redefine</span> your mobile experience.
          </p>
        </div>

        {/* Product Navigation */}
        <div className="flex justify-center mb-12">
          <div className="flex glass-cyber rounded-full p-2 border border-cyber-primary/30">
            {phoneModels.map((model, index) => (
              <Button
                key={model.id}
                variant={selectedModel === index ? "default" : "ghost"}
                className={`rounded-full px-6 py-2 mx-1 transition-all duration-300 font-cyber text-sm ${
                  selectedModel === index
                    ? "bg-gradient-to-r from-cyber-primary to-cyber-secondary text-cyber-dark shadow-lg glow-primary"
                    : "text-cyber-text-secondary hover:text-cyber-primary hover:bg-cyber-primary/10"
                }`}
                onClick={() => setSelectedModel(index)}
              >
                {model.name}
              </Button>
            ))}
          </div>
        </div>

        {/* Featured Product */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Product Image */}
          <div className="relative">
            <div className="relative group">
              {/* Holographic Effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-cyber-primary/20 to-cyber-secondary/20 rounded-3xl blur-3xl group-hover:blur-2xl transition-all duration-500 scale-105 animate-pulse-glow"></div>
              
              {/* Product Container */}
              <div className="relative glass-card-cyber rounded-3xl p-12 overflow-hidden border border-cyber-primary/30">
                <img
                  src={phoneModels[selectedModel].image}
                  alt={phoneModels[selectedModel].name}
                  className="w-full h-96 object-contain drop-shadow-2xl group-hover:scale-105 transition-transform duration-500 filter brightness-110 contrast-125"
                />
                
                {/* NEW Badge */}
                <div className="absolute top-6 right-6">
                  <Badge className="bg-gradient-to-r from-cyber-secondary to-cyber-accent text-cyber-dark font-cyber animate-neon-flicker">
                    <Zap size={14} className="mr-1" />
                    NEW
                  </Badge>
                </div>

                {/* Cyber Overlay Effects */}
                <div className="absolute inset-0 bg-gradient-to-t from-cyber-primary/10 via-transparent to-cyber-secondary/10 pointer-events-none animate-gradient"></div>
                
                {/* Corner Decorations */}
                <div className="absolute top-4 left-4 w-6 h-6 border-l-2 border-t-2 border-cyber-primary animate-pulse"></div>
                <div className="absolute top-4 right-4 w-6 h-6 border-r-2 border-t-2 border-cyber-secondary animate-pulse"></div>
                <div className="absolute bottom-4 left-4 w-6 h-6 border-l-2 border-b-2 border-cyber-accent animate-pulse"></div>
                <div className="absolute bottom-4 right-4 w-6 h-6 border-r-2 border-b-2 border-cyber-primary animate-pulse"></div>
              </div>
            </div>
          </div>

          {/* Product Details */}
          <div className="space-y-8">
            <div>
              <h3 className="text-3xl md:text-4xl font-bold text-white mb-2 font-cyber">
                {phoneModels[selectedModel].name}
              </h3>
              <p className="text-xl text-cyber-primary font-semibold mb-4 font-cyber">
                {phoneModels[selectedModel].tagline}
              </p>
              <p className="text-3xl font-bold text-cyber-accent font-cyber text-glow-accent">
                {phoneModels[selectedModel].price}
              </p>
            </div>

            {/* Key Features */}
            <div>
              <h4 className="text-lg font-semibold text-white mb-4 font-cyber">KEY FEATURES</h4>
              <div className="grid grid-cols-2 gap-3">
                {phoneModels[selectedModel].keyFeatures.map((feature, index) => (
                  <div
                    key={index}
                    className="glass-cyber p-4 rounded-lg text-sm font-medium text-cyber-text-secondary border border-cyber-primary/20 hover:border-cyber-primary/50 transition-all duration-300 hover:glow-primary"
                  >
                    <span className="text-cyber-primary font-cyber">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Colors */}
            <div>
              <h4 className="text-lg font-semibold text-white mb-4 font-cyber">AVAILABLE COLORS</h4>
              <div className="flex space-x-4">
                {phoneModels[selectedModel].colors.map((color, index) => (
                  <div key={index} className="text-center group cursor-pointer">
                    <div className={`w-12 h-12 rounded-full border-2 border-cyber-primary/30 mb-2 transition-all duration-300 group-hover:scale-110 group-hover:glow-primary ${
                      color.includes('Black') ? 'bg-gray-900' :
                      color.includes('White') ? 'bg-white' :
                      color.includes('Blue') ? 'bg-blue-600' :
                      color.includes('Gray') ? 'bg-gray-600' :
                      color.includes('Green') ? 'bg-green-600' :
                      'bg-gray-400'
                    }`}></div>
                    <span className="text-xs text-cyber-text-secondary group-hover:text-cyber-primary transition-colors duration-300">{color}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-4">
              <Button className="btn-cyber px-8 py-3 rounded-lg font-semibold transition-all duration-300 hover:scale-105 group">
                <Zap size={18} className="mr-2 group-hover:animate-pulse" />
                Pre-order Now
              </Button>
              <Button className="bg-transparent border-2 border-cyber-accent text-cyber-accent hover:bg-cyber-accent/10 px-8 py-3 rounded-lg font-semibold transition-all duration-300 hover:scale-105 hover:glow-accent">
                Learn More
              </Button>
            </div>
          </div>
        </div>

        {/* Navigation Arrows */}
        <div className="flex justify-center mt-16 space-x-6">
          <Button
            size="icon"
            className="rounded-full bg-cyber-dark-light border-2 border-cyber-primary text-cyber-primary hover:bg-cyber-primary hover:text-cyber-dark transition-all duration-300 hover:scale-110 hover:glow-primary"
            onClick={() => setSelectedModel((prev) => (prev === 0 ? phoneModels.length - 1 : prev - 1))}
          >
            <ChevronLeft size={20} />
          </Button>
          <Button
            size="icon"
            className="rounded-full bg-cyber-dark-light border-2 border-cyber-primary text-cyber-primary hover:bg-cyber-primary hover:text-cyber-dark transition-all duration-300 hover:scale-110 hover:glow-primary"
            onClick={() => setSelectedModel((prev) => (prev === phoneModels.length - 1 ? 0 : prev + 1))}
          >
            <ChevronRight size={20} />
          </Button>
        </div>
      </div>

      {/* Bottom Cyber Effect */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-cyber-dark to-transparent pointer-events-none"></div>
    </section>
  );
};

export default ProductShowcase;
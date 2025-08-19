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
    <section id="products" className="py-20 bg-gradient-to-br from-indigo-50/50 to-purple-50/50 relative overflow-hidden">
      {/* Parallax Background */}
      <div ref={sectionRef} className="absolute inset-0 glass-pattern opacity-30"></div>
      
      {/* Floating Elements */}
      <div className="absolute top-20 left-10 w-4 h-4 bg-indigo-400/60 rounded-full animate-float opacity-60"></div>
      <div className="absolute top-40 right-20 w-6 h-6 bg-purple-400/60 rounded-full animate-float opacity-40" style={{animationDelay: '1s'}}></div>
      <div className="absolute bottom-40 left-1/4 w-3 h-3 bg-pink-400/60 rounded-full animate-float opacity-50" style={{animationDelay: '2s'}}></div>
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <Badge className="glass-card text-indigo-600 border border-white/30 mb-6 font-glass px-4 py-2">
            <Star size={16} className="mr-2" />
            PRODUCT LINEUP
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold text-glass-primary mb-6 font-glass">
            Our <span className="gradient-text">Premium</span> Collection
          </h2>
          <p className="text-xl text-glass-secondary max-w-3xl mx-auto">
            Choose from our <span className="text-indigo-600">revolutionary</span> smartphone collection, 
            each designed to <span className="text-purple-600">redefine</span> your mobile experience.
          </p>
        </div>

        {/* Product Navigation */}
        <div className="flex justify-center mb-12">
          <div className="flex glass-card rounded-full p-2 border border-white/30">
            {phoneModels.map((model, index) => (
              <Button
                key={model.id}
                variant={selectedModel === index ? "default" : "ghost"}
                className={`rounded-full px-6 py-2 mx-1 transition-all duration-300 font-glass text-sm ${
                  selectedModel === index
                    ? "glass-button-primary shadow-lg soft-glow"
                    : "text-glass-secondary hover:text-indigo-600 hover:bg-white/10"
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
              {/* Soft Glow Effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-indigo-400/20 to-purple-400/20 rounded-3xl blur-3xl group-hover:blur-2xl transition-all duration-500 scale-105 animate-gentle-pulse"></div>
              
              {/* Product Container */}
              <div className="relative glass-card rounded-3xl p-12 overflow-hidden border border-white/30 glass-hover">
                <img
                  src={phoneModels[selectedModel].image}
                  alt={phoneModels[selectedModel].name}
                  className="w-full h-96 object-contain drop-shadow-2xl group-hover:scale-105 transition-transform duration-500"
                />
                
                {/* NEW Badge */}
                <div className="absolute top-6 right-6">
                  <Badge className="glass-button-primary font-glass animate-glass-breathe px-3 py-1">
                    <Zap size={14} className="mr-1" />
                    NEW
                  </Badge>
                </div>

                {/* Glass Overlay Effects */}
                <div className="absolute inset-0 bg-gradient-to-t from-indigo-400/10 via-transparent to-purple-400/10 pointer-events-none animate-gradient"></div>
                
                {/* Corner Decorations */}
                <div className="absolute top-4 left-4 w-6 h-6 border-l-2 border-t-2 border-white/30 animate-pulse"></div>
                <div className="absolute top-4 right-4 w-6 h-6 border-r-2 border-t-2 border-white/30 animate-pulse"></div>
                <div className="absolute bottom-4 left-4 w-6 h-6 border-l-2 border-b-2 border-white/30 animate-pulse"></div>
                <div className="absolute bottom-4 right-4 w-6 h-6 border-r-2 border-b-2 border-white/30 animate-pulse"></div>
              </div>
            </div>
          </div>

          {/* Product Details */}
          <div className="space-y-8">
            <div>
              <h3 className="text-3xl md:text-4xl font-bold text-glass-primary mb-2 font-glass">
                {phoneModels[selectedModel].name}
              </h3>
              <p className="text-xl text-indigo-600 font-semibold mb-4 font-glass">
                {phoneModels[selectedModel].tagline}
              </p>
              <p className="text-3xl font-bold text-purple-600 font-glass">
                {phoneModels[selectedModel].price}
              </p>
            </div>

            {/* Key Features */}
            <div>
              <h4 className="text-lg font-semibold text-glass-primary mb-4 font-glass">KEY FEATURES</h4>
              <div className="grid grid-cols-2 gap-3">
                {phoneModels[selectedModel].keyFeatures.map((feature, index) => (
                  <div
                    key={index}
                    className="glass-card p-4 rounded-xl text-sm font-medium text-glass-secondary border border-white/20 hover:border-white/40 transition-all duration-300 soft-glow glass-hover"
                  >
                    <span className="text-indigo-600 font-glass">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Colors */}
            <div>
              <h4 className="text-lg font-semibold text-glass-primary mb-4 font-glass">AVAILABLE COLORS</h4>
              <div className="flex space-x-4">
                {phoneModels[selectedModel].colors.map((color, index) => (
                  <div key={index} className="text-center group cursor-pointer">
                    <div className={`w-12 h-12 rounded-full border-2 border-white/30 mb-2 transition-all duration-300 group-hover:scale-110 soft-glow ${
                      color.includes('Black') ? 'bg-gray-900' :
                      color.includes('White') ? 'bg-white' :
                      color.includes('Blue') ? 'bg-blue-600' :
                      color.includes('Gray') ? 'bg-gray-600' :
                      color.includes('Green') ? 'bg-green-600' :
                      'bg-gray-400'
                    }`}></div>
                    <span className="text-xs text-glass-secondary group-hover:text-indigo-600 transition-colors duration-300">{color}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-4">
              <Button className="glass-button-primary px-8 py-3 rounded-xl font-semibold transition-all duration-300 hover:scale-105 group font-glass">
                <Zap size={18} className="mr-2 group-hover:animate-pulse" />
                Pre-order Now
              </Button>
              <Button className="glass-button text-indigo-600 hover:text-purple-600 px-8 py-3 rounded-xl font-semibold transition-all duration-300 hover:scale-105 font-glass">
                Learn More
              </Button>
            </div>
          </div>
        </div>

        {/* Navigation Arrows */}
        <div className="flex justify-center mt-16 space-x-6">
          <Button
            size="icon"
            className="rounded-full glass-button text-indigo-600 hover:text-purple-600 border border-white/30 transition-all duration-300 hover:scale-110 soft-glow"
            onClick={() => setSelectedModel((prev) => (prev === 0 ? phoneModels.length - 1 : prev - 1))}
          >
            <ChevronLeft size={20} />
          </Button>
          <Button
            size="icon"
            className="rounded-full glass-button text-indigo-600 hover:text-purple-600 border border-white/30 transition-all duration-300 hover:scale-110 soft-glow"
            onClick={() => setSelectedModel((prev) => (prev === phoneModels.length - 1 ? 0 : prev + 1))}
          >
            <ChevronRight size={20} />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ProductShowcase;
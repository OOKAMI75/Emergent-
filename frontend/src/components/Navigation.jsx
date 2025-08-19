import React, { useState, useEffect } from "react";
import { Button } from "./ui/button";
import { Menu, X, Smartphone, Zap } from "lucide-react";

const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { name: "Products", href: "#products" },
    { name: "Features", href: "#features" },
    { name: "Innovation", href: "#innovation" },
    { name: "Support", href: "#support" },
  ];

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${
      isScrolled 
        ? "glass-cyber border-b border-cyber-primary/30" 
        : "bg-transparent"
    }`}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <div className="relative">
              <Smartphone className="h-8 w-8 text-cyber-primary transform rotate-12 transition-transform duration-300 hover:rotate-0 animate-neon-flicker" />
              <div className="absolute inset-0 bg-cyber-primary/20 rounded-full blur-lg scale-150 opacity-0 hover:opacity-100 transition-opacity duration-300"></div>
            </div>
            <span className="text-2xl font-bold text-white font-cyber tracking-wider">
              <span className="text-cyber-primary">O</span>KAMI
            </span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item, index) => (
              <a
                key={item.name}
                href={item.href}
                className="text-cyber-text-secondary hover:text-cyber-primary transition-colors duration-300 font-medium relative group"
              >
                {item.name}
                <div className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-cyber-primary to-cyber-secondary group-hover:w-full transition-all duration-300"></div>
              </a>
            ))}
            <Button className="btn-cyber px-6 py-2 rounded-lg transition-all duration-300 hover:scale-105 group">
              <Zap size={16} className="mr-2 group-hover:animate-pulse" />
              Order Now
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-cyber-primary hover:bg-cyber-primary/10 border border-cyber-primary/30"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden absolute top-16 left-0 right-0 glass-cyber border-b border-cyber-primary/30 shadow-lg">
          <div className="px-6 py-4 space-y-4">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="block text-cyber-text-secondary hover:text-cyber-primary transition-colors duration-300 font-medium"
                onClick={() => setIsMenuOpen(false)}
              >
                {item.name}
              </a>
            ))}
            <Button className="w-full btn-cyber rounded-lg transition-all duration-300">
              <Zap size={16} className="mr-2" />
              Order Now
            </Button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navigation;
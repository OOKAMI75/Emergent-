import React, { useEffect, useRef } from "react";
import { Smartphone, Twitter, Instagram, Youtube, Linkedin, Send } from "lucide-react";
import { brandInfo } from "../data/mock";

const Footer = () => {
  const footerRef = useRef(null);
  const currentYear = new Date().getFullYear();
  
  useEffect(() => {
    const handleScroll = () => {
      if (!footerRef.current) return;
      const scrolled = window.pageYOffset;
      const rate = scrolled * 0.1;
      footerRef.current.style.transform = `translateY(${-rate}px)`;
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  
  const socialLinks = [
    { icon: Twitter, href: "#", name: "Twitter" },
    { icon: Instagram, href: "#", name: "Instagram" },
    { icon: Youtube, href: "#", name: "YouTube" },
    { icon: Linkedin, href: "#", name: "LinkedIn" }
  ];

  const footerSections = [
    {
      title: "Products",
      links: ["OKAMI X1 Pro", "OKAMI X1", "OKAMI Z1", "Accessories"]
    },
    {
      title: "Support",
      links: ["Help Center", "Device Setup", "Warranty", "Contact Us"]
    },
    {
      title: "Company",
      links: ["About Us", "Careers", "News", "Investors"]
    },
    {
      title: "Legal",
      links: ["Privacy Policy", "Terms of Service", "Cookie Policy", "GDPR"]
    }
  ];

  return (
    <footer ref={footerRef} className="bg-cyber-dark-light border-t border-cyber-primary/30 relative overflow-hidden">
      {/* Cyber Grid Background */}
      <div className="absolute inset-0 cyber-grid opacity-5"></div>
      
      {/* Top Scan Line */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-cyber-primary to-transparent animate-cyber-scan"></div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        {/* Main Footer Content */}
        <div className="py-16 grid md:grid-cols-2 lg:grid-cols-6 gap-8">
          {/* Brand Section */}
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center space-x-3">
              <div className="relative">
                <Smartphone className="h-8 w-8 text-cyber-primary animate-neon-flicker" />
                <div className="absolute inset-0 bg-cyber-primary/20 rounded-full blur-lg"></div>
              </div>
              <span className="text-2xl font-bold text-white font-cyber">
                <span className="text-cyber-primary">O</span>KAMI
              </span>
            </div>
            <p className="text-cyber-text-secondary max-w-md leading-relaxed">
              Experience the <span className="text-cyber-primary">next generation</span> of mobile 
              technology with <span className="text-cyber-accent">OKAMI's</span> revolutionary smartphones.
            </p>
            
            {/* Social Links */}
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <a
                  key={social.name}
                  href={social.href}
                  className="w-12 h-12 glass-cyber rounded-full flex items-center justify-center text-cyber-primary hover:text-cyber-accent border border-cyber-primary/20 hover:border-cyber-primary/50 hover:scale-110 hover:glow-primary transition-all duration-300 group"
                  aria-label={social.name}
                >
                  <social.icon size={18} className="group-hover:animate-pulse" />
                </a>
              ))}
            </div>
          </div>

          {/* Footer Sections */}
          {footerSections.map((section, index) => (
            <div key={section.title} className="relative">
              <h3 className="font-semibold mb-4 text-white font-cyber relative">
                {section.title.toUpperCase()}
                <div className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-cyber-primary to-cyber-secondary group-hover:w-full transition-all duration-500"></div>
              </h3>
              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-cyber-text-secondary hover:text-cyber-primary transition-colors duration-300 text-sm relative group"
                    >
                      {link}
                      <div className="absolute -bottom-0.5 left-0 w-0 h-px bg-cyber-primary group-hover:w-full transition-all duration-300"></div>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Newsletter Signup */}
        <div className="py-8 border-t border-cyber-primary/20">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-xl font-bold mb-2 text-white font-cyber">
                STAY <span className="text-cyber-primary">CONNECTED</span>
              </h3>
              <p className="text-cyber-text-secondary">
                Get the latest news and <span className="text-cyber-accent">exclusive</span> offers from OKAMI.
              </p>
            </div>
            <div className="flex gap-4">
              <div className="flex-1 relative">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full px-4 py-3 bg-cyber-dark-accent/50 border border-cyber-primary/30 rounded-lg text-white placeholder-cyber-text-secondary focus:outline-none focus:border-cyber-primary focus:glow-primary transition-all duration-300 backdrop-blur-sm"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-cyber-primary/5 to-cyber-secondary/5 rounded-lg pointer-events-none"></div>
              </div>
              <button className="bg-gradient-to-r from-cyber-primary to-cyber-secondary hover:from-cyber-secondary hover:to-cyber-primary text-cyber-dark px-8 py-3 rounded-lg font-semibold transition-all duration-300 hover:scale-105 hover:glow-primary font-cyber group">
                <Send size={16} className="inline mr-2 group-hover:animate-pulse" />
                SUBSCRIBE
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="py-6 border-t border-cyber-primary/20 flex flex-col md:flex-row justify-between items-center">
          <p className="text-cyber-text-secondary text-sm font-cyber">
            © {currentYear} OKAMI. <span className="text-cyber-primary">ALL RIGHTS RESERVED.</span>
          </p>
          <p className="text-cyber-text-secondary text-sm mt-4 md:mt-0 font-cyber">
            <span className="text-cyber-accent">DESIGNED FOR THE FUTURE.</span> BUILT FOR TODAY.
          </p>
        </div>
      </div>

      {/* Bottom Glow Effect */}
      <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-96 h-1 bg-gradient-to-r from-transparent via-cyber-primary to-transparent blur-sm"></div>
    </footer>
  );
};

export default Footer;
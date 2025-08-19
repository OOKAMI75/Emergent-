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
    <footer ref={footerRef} className="bg-gradient-to-br from-gray-900/95 to-slate-900/95 backdrop-blur-xl border-t border-white/20 relative overflow-hidden">
      {/* Glass Pattern Background */}
      <div className="absolute inset-0 glass-pattern opacity-5"></div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        {/* Main Footer Content */}
        <div className="py-16 grid md:grid-cols-2 lg:grid-cols-6 gap-8">
          {/* Brand Section */}
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center space-x-3">
              <div className="relative">
                <Smartphone className="h-8 w-8 text-red-500 animate-glass-breathe" />
                <div className="absolute inset-0 bg-red-400/20 rounded-full blur-lg"></div>
              </div>
              <span className="text-2xl font-bold text-white font-glass">
                <span className="text-red-500">O</span>KAMI
              </span>
            </div>
            <p className="text-gray-300 max-w-md leading-relaxed">
              Experience the <span className="text-red-400">next generation</span> of mobile 
              technology with <span className="text-gray-400">OKAMI's</span> revolutionary smartphones.
            </p>
            
            {/* Social Links */}
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <a
                  key={social.name}
                  href={social.href}
                  className="w-12 h-12 glass-card rounded-full flex items-center justify-center text-red-400 hover:text-white border border-white/20 hover:border-white/50 hover:scale-110 soft-glow transition-all duration-300 group"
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
              <h3 className="font-semibold mb-4 text-white font-glass relative">
                {section.title.toUpperCase()}
                <div className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-red-500 to-gray-500 group-hover:w-full transition-all duration-500"></div>
              </h3>
              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-gray-400 hover:text-red-400 transition-colors duration-300 text-sm relative group"
                    >
                      {link}
                      <div className="absolute -bottom-0.5 left-0 w-0 h-px bg-red-400 group-hover:w-full transition-all duration-300"></div>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Newsletter Signup */}
        <div className="py-8 border-t border-white/20">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-xl font-bold mb-2 text-white font-glass">
                STAY <span className="text-red-400">CONNECTED</span>
              </h3>
              <p className="text-gray-400">
                Get the latest news and <span className="text-gray-300">exclusive</span> offers from OKAMI.
              </p>
            </div>
            <div className="flex gap-4">
              <div className="flex-1 relative">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full px-4 py-3 glass-card border border-white/30 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-red-400 focus:soft-glow transition-all duration-300 backdrop-blur-sm"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-red-400/5 to-gray-400/5 rounded-lg pointer-events-none"></div>
              </div>
              <button className="glass-button-primary px-8 py-3 rounded-lg font-semibold transition-all duration-300 hover:scale-105 soft-glow font-glass group">
                <Send size={16} className="inline mr-2 group-hover:animate-pulse" />
                SUBSCRIBE
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="py-6 border-t border-white/20 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm font-glass">
            © {currentYear} OKAMI. <span className="text-red-400">ALL RIGHTS RESERVED.</span>
          </p>
          <p className="text-gray-400 text-sm mt-4 md:mt-0 font-glass">
            <span className="text-gray-300">DESIGNED FOR THE FUTURE.</span> BUILT FOR TODAY.
          </p>
        </div>
      </div>

      {/* Bottom Glow Effect */}
      <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-96 h-1 bg-gradient-to-r from-transparent via-red-400/60 to-transparent blur-sm"></div>
    </footer>
  );
};

export default Footer;
import React from "react";
import { Smartphone, Twitter, Instagram, Youtube, Linkedin } from "lucide-react";
import { brandInfo } from "../data/mock";

const Footer = () => {
  const currentYear = new Date().getFullYear();
  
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
    <footer className="bg-okami-dark text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="py-16 grid md:grid-cols-2 lg:grid-cols-6 gap-8">
          {/* Brand Section */}
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center space-x-2">
              <Smartphone className="h-8 w-8 text-okami-accent" />
              <span className="text-2xl font-bold">OKAMI</span>
            </div>
            <p className="text-okami-text-subtle-dark max-w-md leading-relaxed">
              {brandInfo.description}
            </p>
            
            {/* Social Links */}
            <div className="flex space-x-4">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-okami-accent hover:scale-110 transition-all duration-300"
                  aria-label={social.name}
                >
                  <social.icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Footer Sections */}
          {footerSections.map((section) => (
            <div key={section.title}>
              <h3 className="font-semibold mb-4 text-white">
                {section.title}
              </h3>
              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-okami-text-subtle-dark hover:text-okami-accent transition-colors duration-300 text-sm"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Newsletter Signup */}
        <div className="py-8 border-t border-white/10">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-xl font-bold mb-2">Stay Connected</h3>
              <p className="text-okami-text-subtle-dark">
                Get the latest news and exclusive offers from OKAMI.
              </p>
            </div>
            <div className="flex gap-4">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 bg-white/10 border border-white/20 rounded-full text-white placeholder-white/60 focus:outline-none focus:border-okami-accent transition-colors duration-300"
              />
              <button className="bg-okami-accent hover:bg-okami-accent/90 text-white px-8 py-3 rounded-full font-semibold transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-okami-accent/25">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="py-6 border-t border-white/10 flex flex-col md:flex-row justify-between items-center">
          <p className="text-okami-text-subtle-dark text-sm">
            © {currentYear} OKAMI. All rights reserved.
          </p>
          <p className="text-okami-text-subtle-dark text-sm mt-4 md:mt-0">
            Designed for the future. Built for today.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
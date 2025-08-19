import React from "react";
import Navigation from "./Navigation";
import HeroSection from "./HeroSection";
import ProductShowcase from "./ProductShowcase";
import FeaturesSection from "./FeaturesSection";
import InnovationSection from "./InnovationSection";
import Footer from "./Footer";

const HomePage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 to-white text-glass-primary overflow-x-hidden">
      <Navigation />
      <HeroSection />
      <ProductShowcase />
      <FeaturesSection />
      <InnovationSection />
      <Footer />
    </div>
  );
};

export default HomePage;
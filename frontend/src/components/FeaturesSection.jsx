import React from "react";
import { Card, CardContent } from "./ui/card";
import * as LucideIcons from "lucide-react";
import { features } from "../data/mock";

const FeaturesSection = () => {
  const getIcon = (iconName) => {
    const Icon = LucideIcons[iconName];
    return Icon ? <Icon size={32} /> : <LucideIcons.Smartphone size={32} />;
  };

  return (
    <section id="features" className="py-20 bg-gradient-to-br from-okami-cream to-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-okami-dark mb-4">
            Revolutionary <span className="text-okami-accent">Features</span>
          </h2>
          <p className="text-xl text-okami-text-subtle max-w-3xl mx-auto">
            Experience cutting-edge technology designed to enhance every aspect of your digital life.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card
              key={feature.id}
              className="group bg-white hover:bg-gradient-to-br hover:from-white hover:to-okami-cream border-0 shadow-lg hover:shadow-xl transition-all duration-500 hover:scale-105 transform-gpu"
            >
              <CardContent className="p-8 text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-okami-accent/10 text-okami-accent rounded-full mb-6 group-hover:bg-okami-accent group-hover:text-white transition-all duration-300 group-hover:scale-110">
                  {getIcon(feature.icon)}
                </div>
                <h3 className="text-xl font-bold text-okami-dark mb-4 group-hover:text-okami-accent transition-colors duration-300">
                  {feature.title}
                </h3>
                <p className="text-okami-text-subtle leading-relaxed">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <div className="inline-flex items-center px-6 py-3 bg-white rounded-full shadow-lg">
            <span className="text-okami-text-subtle mr-2">Want to see more?</span>
            <button className="text-okami-accent font-semibold hover:text-okami-accent/80 transition-colors duration-300">
              View All Features →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
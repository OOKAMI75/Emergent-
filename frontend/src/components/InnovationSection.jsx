import React from "react";
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { Sparkles, Zap, Shield } from "lucide-react";
import { innovations, specifications } from "../data/mock";

const InnovationSection = () => {
  return (
    <section id="innovation" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <Badge className="bg-okami-accent/10 text-okami-accent mb-4">
            Innovation Lab
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold text-okami-dark mb-4">
            Tomorrow's <span className="text-okami-accent">Technology</span>
          </h2>
          <p className="text-xl text-okami-text-subtle max-w-3xl mx-auto">
            Discover the breakthrough innovations that power the future of mobile technology.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Innovations */}
          <div className="space-y-8">
            {innovations.map((innovation, index) => (
              <div
                key={index}
                className="group flex items-start space-x-4 p-6 rounded-2xl hover:bg-okami-cream/50 transition-all duration-300"
              >
                <div className="flex-shrink-0 w-12 h-12 bg-okami-accent/10 text-okami-accent rounded-full flex items-center justify-center group-hover:bg-okami-accent group-hover:text-white transition-all duration-300">
                  {index === 0 && <Sparkles size={24} />}
                  {index === 1 && <Shield size={24} />}
                  {index === 2 && <Zap size={24} />}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-okami-dark mb-2 group-hover:text-okami-accent transition-colors duration-300">
                    {innovation.title}
                  </h3>
                  <p className="text-okami-text-subtle leading-relaxed">
                    {innovation.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Specifications */}
          <Card className="bg-gradient-to-br from-okami-accent to-blue-600 text-white border-0 shadow-2xl">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold mb-6 text-center">
                OKAMI X1 Pro Specifications
              </h3>
              <div className="space-y-4">
                {Object.entries(specifications["OKAMI X1 Pro"]).map(([key, value]) => (
                  <div key={key} className="flex justify-between items-start py-3 border-b border-white/20 last:border-b-0">
                    <span className="font-semibold text-white/90 capitalize">
                      {key.replace(/([A-Z])/g, ' $1').trim()}:
                    </span>
                    <span className="text-right text-white font-medium max-w-[60%]">
                      {value}
                    </span>
                  </div>
                ))}
              </div>
              
              {/* Holographic Effect Overlay */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-30 transform -skew-x-12 animate-pulse"></div>
            </CardContent>
          </Card>
        </div>

        {/* Tech Stats */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-okami-accent mb-2">108MP</div>
            <div className="text-okami-text-subtle font-medium">Camera Resolution</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-okami-accent mb-2">3nm</div>
            <div className="text-okami-text-subtle font-medium">Process Technology</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-okami-accent mb-2">5000mAh</div>
            <div className="text-okami-text-subtle font-medium">Battery Capacity</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-okami-accent mb-2">120Hz</div>
            <div className="text-okami-text-subtle font-medium">Refresh Rate</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default InnovationSection;
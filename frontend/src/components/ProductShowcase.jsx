import React, { useState } from "react";
import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { phoneModels } from "../data/mock";

const ProductShowcase = () => {
  const [selectedModel, setSelectedModel] = useState(0);

  return (
    <section id="products" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-okami-dark mb-4">
            Our <span className="text-okami-accent">Lineup</span>
          </h2>
          <p className="text-xl text-okami-text-subtle max-w-3xl mx-auto">
            Choose from our revolutionary smartphone collection, each designed to redefine your mobile experience.
          </p>
        </div>

        {/* Product Navigation */}
        <div className="flex justify-center mb-12">
          <div className="flex bg-okami-cream rounded-full p-2">
            {phoneModels.map((model, index) => (
              <Button
                key={model.id}
                variant={selectedModel === index ? "default" : "ghost"}
                className={`rounded-full px-6 py-2 mx-1 transition-all duration-300 ${
                  selectedModel === index
                    ? "bg-okami-accent text-white shadow-lg"
                    : "text-okami-text-subtle hover:text-okami-accent"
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
              <div className="absolute inset-0 bg-gradient-to-r from-okami-accent/20 to-blue-500/20 rounded-3xl blur-3xl group-hover:blur-2xl transition-all duration-500 scale-105"></div>
              <div className="relative bg-gradient-to-br from-gray-100 to-gray-200 rounded-3xl p-12 overflow-hidden">
                <img
                  src={phoneModels[selectedModel].image}
                  alt={phoneModels[selectedModel].name}
                  className="w-full h-96 object-contain drop-shadow-2xl group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-6 right-6">
                  <Badge className="bg-okami-accent text-white">
                    NEW
                  </Badge>
                </div>
              </div>
            </div>
          </div>

          {/* Product Details */}
          <div className="space-y-8">
            <div>
              <h3 className="text-3xl md:text-4xl font-bold text-okami-dark mb-2">
                {phoneModels[selectedModel].name}
              </h3>
              <p className="text-xl text-okami-accent font-semibold mb-4">
                {phoneModels[selectedModel].tagline}
              </p>
              <p className="text-3xl font-bold text-okami-dark">
                {phoneModels[selectedModel].price}
              </p>
            </div>

            {/* Key Features */}
            <div>
              <h4 className="text-lg font-semibold text-okami-dark mb-4">Key Features</h4>
              <div className="grid grid-cols-2 gap-3">
                {phoneModels[selectedModel].keyFeatures.map((feature, index) => (
                  <div
                    key={index}
                    className="bg-okami-cream p-3 rounded-lg text-sm font-medium text-okami-text-light"
                  >
                    {feature}
                  </div>
                ))}
              </div>
            </div>

            {/* Colors */}
            <div>
              <h4 className="text-lg font-semibold text-okami-dark mb-4">Available Colors</h4>
              <div className="flex space-x-3">
                {phoneModels[selectedModel].colors.map((color, index) => (
                  <div key={index} className="text-center">
                    <div className={`w-12 h-12 rounded-full border-2 border-gray-300 mb-2 ${
                      color.includes('Black') ? 'bg-gray-900' :
                      color.includes('White') ? 'bg-white' :
                      color.includes('Blue') ? 'bg-blue-600' :
                      color.includes('Gray') ? 'bg-gray-600' :
                      color.includes('Green') ? 'bg-green-600' :
                      'bg-gray-400'
                    }`}></div>
                    <span className="text-xs text-okami-text-subtle">{color}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-4">
              <Button className="bg-okami-accent hover:bg-okami-accent/90 text-white px-8 py-3 rounded-full font-semibold transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-okami-accent/25">
                Pre-order Now
              </Button>
              <Button variant="outline" className="border-okami-accent text-okami-accent hover:bg-okami-accent hover:text-white px-8 py-3 rounded-full font-semibold transition-all duration-300">
                Learn More
              </Button>
            </div>
          </div>
        </div>

        {/* Navigation Arrows */}
        <div className="flex justify-center mt-12 space-x-4">
          <Button
            variant="outline"
            size="icon"
            className="rounded-full border-okami-accent text-okami-accent hover:bg-okami-accent hover:text-white transition-all duration-300"
            onClick={() => setSelectedModel((prev) => (prev === 0 ? phoneModels.length - 1 : prev - 1))}
          >
            <ChevronLeft size={20} />
          </Button>
          <Button
            variant="outline"
            size="icon"
            className="rounded-full border-okami-accent text-okami-accent hover:bg-okami-accent hover:text-white transition-all duration-300"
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
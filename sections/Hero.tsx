import React from 'react';
import { Leaf, ArrowRight, ArrowUpRight } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section id="hero" className="container mx-auto max-w-screen-2xl">
      <div className="flex flex-col lg:flex-row min-h-[calc(100vh-80px)]">
        <div className="w-full lg:w-1/2 flex flex-col justify-center">
          <div className="px-6 sm:p-12 lg:p-14">
            <div data-animate="fade-in-down" className="inline-flex items-center gap-2 bg-green-100/80 text-green-800 text-sm font-medium px-4 py-2 rounded-full mb-6 border border-green-200/50">
              <Leaf className="h-5 w-5 text-green-500" />
              Check your carbon footprint
            </div>
            <h1 data-animate="fade-in-up" style={{ transitionDelay: '100ms' }} className="text-5xl sm:text-6xl lg:text-7xl font-extrabold text-[#1C1C1C] tracking-tighter leading-tight mb-10">
              Understand Your Eco Footprint
            </h1>

            <div data-animate="fade-in-up" style={{ transitionDelay: '200ms' }} className="flex flex-col sm:flex-row items-start gap-10 mb-12">
              <div className="flex-shrink-0">
                <p className="text-sm text-gray-500 mb-2">Average CO2 Reduction</p>
                <div className="flex items-center gap-4">
                  <div className="flex -space-x-3">
                    <img className="inline-block h-10 w-10 rounded-full ring-2 ring-white" src="https://i.pravatar.cc/40?img=4" alt="User 1" />
                    <img className="inline-block h-10 w-10 rounded-full ring-2 ring-white" src="https://i.pravatar.cc/40?img=5" alt="User 2" />
                    <img className="inline-block h-10 w-10 rounded-full ring-2 ring-white" src="https://i.pravatar.cc/40?img=6" alt="User 3" />
                  </div>
                  <p className="text-3xl font-bold">1.5 Tons/yr</p>
                </div>
              </div>
              <div className="border-l border-gray-200 pl-8 pt-1">
                <p className="text-gray-600 leading-relaxed max-w-sm">
                  Discover your environmental impact and get personalized tips to live more sustainably.
                </p>
              </div>
            </div>

            <a data-animate="fade-in-up" style={{ transitionDelay: '300ms' }} href="#quiz" className="inline-flex items-center bg-gray-100 hover:bg-gray-200/80 transition-all duration-300 rounded-2xl p-2 text-lg font-semibold group">
              <span className="px-6">Calculate your footprint</span>
              <span className="bg-brand-green text-white rounded-xl p-3 transform group-hover:scale-105 transition-transform">
                <ArrowRight className="h-6 w-6" />
              </span>
            </a>
          </div>
        </div>
        <div data-animate="zoom-in" style={{ transitionDelay: '100ms' }} className="w-full lg:w-1/2 p-4">
          <div className="relative w-full h-[600px] lg:h-full">
            <img
              src="https://images.unsplash.com/photo-1472214103451-9374bd1c798e?q=80&w=2070&auto=format&fit=crop"
              alt="Lush green valley with a river"
              className="absolute inset-0 w-full h-full object-cover rounded-3xl"
            />
            <div className="absolute inset-0 bg-blue-200/10 rounded-3xl"></div>

            <a href="#" className="absolute top-8 right-8 flex items-center gap-2 bg-gray-800/50 text-white text-sm font-medium px-4 py-2 rounded-full backdrop-blur-sm hover:bg-gray-800/70 transition-colors">
              Contact us
              <ArrowUpRight className="h-4 w-4" />
            </a>

          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
import React from 'react';
import { ArrowRight, BarChart3, Users, Sparkles } from 'lucide-react';

const Features: React.FC = () => {
  return (
    <section id="features" className="py-24 bg-[#FDFDFC]">
      <div className="container mx-auto max-w-screen-2xl px-6 sm:px-12 lg:px-14">

        <div data-animate="fade-in-up" className="flex flex-col lg:flex-row justify-between items-start mb-16">
          <div className="w-full lg:w-2/3">
            <div className="inline-flex items-center gap-3 bg-gray-100/80 text-gray-700 text-sm font-semibold px-3 py-2 rounded-full mb-6 border border-gray-200/50">
              <div className="bg-brand-green rounded-md p-1.5 flex items-center justify-center">
                <Sparkles className="h-4 w-4 text-white" strokeWidth={2.5} />
              </div>
              <span>Our Features</span>
            </div>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#1C1C1C] tracking-tighter leading-tight">
             Tools for an ecologically smart world
            </h2>
          </div>
          <div className="w-full lg:w-1/3 pt-6 lg:pl-10 mt-6 lg:mt-0">
            <p className="text-gray-600 leading-relaxed max-w-sm">
              We provide the tools and insights you need for a better and greener world
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[0.8fr,1fr,1fr,1fr] gap-6 items-stretch">
          <div data-animate="fade-in-up" style={{ transitionDelay: '100ms' }} className="flex flex-col justify-between py-10">
            <div>
              <p className="text-gray-600 leading-relaxed mb-8">
                Get to know about your ecological thinking
              </p>
            </div>
            <a href="#quiz" className="mt-auto inline-flex items-center justify-center bg-brand-green hover:bg-green-700 transition-colors duration-300 rounded-full p-2 text-base font-semibold group text-white w-max">
              <span className="pl-4 pr-2">Get started</span>
              <span className="bg-white/20 rounded-full p-2 transform transition-transform">
                <ArrowRight className="h-5 w-5" />
              </span>
            </a>
          </div>

          <div data-animate="fade-in-up" style={{ transitionDelay: '200ms' }} className="bg-white p-8 rounded-3xl border border-gray-200/60 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex justify-between items-start mb-12">
                <div className="bg-blue-500 text-white p-3.5 rounded-full shadow-lg shadow-blue-500/20">
                  <BarChart3 className="h-6 w-6" />
                </div>
                <span className="font-mono text-gray-400 text-sm tracking-widest">001</span>
              </div>
              <h3 className="text-2xl font-bold mb-3 text-[#1C1C1C]">Personalized Insights</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Analyze your daily habits and get actionable tips to reduce your footprint.
              </p>
            </div>
            <a href="#" className="mt-10 inline-flex items-center justify-between bg-gray-100 hover:bg-gray-200 transition-colors duration-300 rounded-full p-1.5 text-base font-semibold group w-full">
              <span className="px-4">Learn more</span>
              <span className="bg-white text-black rounded-full p-2.5 transform transition-transform group-hover:scale-105 shadow">
                <ArrowRight className="h-5 w-5" />
              </span>
            </a>
          </div>


          <div data-animate="zoom-in" style={{ transitionDelay: '300ms', backgroundImage: "url('https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=2071&auto=format&fit=crop')" }} className="relative bg-cover bg-center rounded-3xl h-[450px]">
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-3xl"></div>
            <div className="absolute bottom-6 left-6 right-6">
              <div className="bg-white/80 backdrop-blur-md text-gray-800 font-semibold px-5 py-3 rounded-full text-center text-sm shadow-md">
                Track Your Progress
              </div>
            </div>
          </div>
          <div data-animate="fade-in-up" style={{ transitionDelay: '400ms' }} className="bg-[#EBF9F1] p-6 rounded-3xl flex flex-col">
            <div className="bg-brand-green text-white p-3.5 rounded-full w-max mb-6 shadow-lg shadow-green-500/20">
              <Users className="h-6 w-6" />
            </div>
            <div className="aspect-video bg-cover bg-center rounded-2xl mb-6 flex-shrink-0" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1593113646773-973c644a26b6?q=80&w=2070&auto=format&fit=crop')" }}></div>
            <div className="flex flex-col">
              <h3 className="text-2xl font-bold mb-2 text-[#1C1C1C]">Compete with friends</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Compete with friends to see who has a better ecological mind and make a collective impact.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Features;
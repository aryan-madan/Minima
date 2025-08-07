
import React, { useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './sections/Hero';
import Features from './sections/Features';
import Impact from './sections/Impact';
import Quiz from './sections/Quiz';
import Stats from './sections/Stats';
import FAQ from './sections/FAQ';
import Footer from './components/Footer';

/**
 * the main application component that lays out the landing page.
 * it includes a persistent navbar and is structured to guide the user 
 * from the main call-to-action (hero), through the features, and into the interactive quiz.
 */
function App() {
  useEffect(() => {
    const animatedElements = document.querySelectorAll('[data-animate]');

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          // stop observing after it's visible to save resources
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.1, // trigger when 10% of the element is visible
    });

    animatedElements.forEach(el => {
      observer.observe(el);
    });

    // cleanup observer on component unmont
    return () => {
      animatedElements.forEach(el => {
        try {
          observer.unobserve(el);
        } catch (e) {
          // fails silently if element is not observed
        }
      });
    };
  }, []); // empty dependency array ensures this runs once after initial render

  return (
    <div className="bg-white font-sans text-gray-900">
      <Navbar />
      <main>
        <Hero />

        {/* stats section */}
        <section className="relative z-10 -mt-16 lg:-mt-20 container mx-auto max-w-screen-2xl px-6 sm:px-12 lg:px-14">
          <Stats />
        </section>

        <Features />
        <Impact />

        {/* eco footprint quiz section */}
        <section id="quiz" className="py-24 bg-[#FDFDFC]">
          <div className="container mx-auto max-w-screen-2xl px-6 sm:px-12 lg:px-14">
            <h2 data-animate="fade-in-up" className="text-4xl md:text-5xl font-extrabold tracking-tighter text-center text-[#1C1C1C] mb-16">
              What's Your Eco Footprint?
            </h2>
            <Quiz />
          </div>
        </section>

        <FAQ />
      </main>
      <Footer />
    </div>
  );
}

export default App;
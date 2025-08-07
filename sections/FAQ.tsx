
import React, { useState } from 'react';
import { HelpCircle, ArrowRight, Plus, Minus } from 'lucide-react';

const faqData = [
  {
    question: "How does Minima calculate my footprint?",
    answer: "It’s based on your quiz answers. The more mindful your choices, the better your score."
  },
  {
    question: "Is my personal data kept private and secure?",
    answer: "Your data isn't stored anywhere, not even locally."
  },
  {
    question: "Who made Minima?",
    answer: "Minima was created by Aryan Madan and Mihir Narula."
  }
];

const AccordionItem = ({ item, index, isOpen, onToggle }: { item: { question: string, answer: string }, index: number, isOpen: boolean, onToggle: (index: number) => void }) => {
  return (
    <div
      className={`p-6 rounded-2xl transition-all duration-300 ease-in-out border ${isOpen ? 'bg-white border-brand-green ring-1 ring-green-100' : 'bg-gray-100/60 border-transparent hover:bg-gray-100'}`}
    >
      <button
        onClick={() => onToggle(index)}
        className="w-full flex justify-between items-center text-left"
        aria-expanded={isOpen}
      >
        <div className="flex items-center gap-4">
          <span className="text-gray-400 font-mono text-sm">{(index + 1).toString().padStart(3, '0')}</span>
          <span className="font-semibold text-gray-800">{item.question}</span>
        </div>
        <div className="flex-shrink-0">
          {isOpen ? <Minus className="h-5 w-5 text-gray-700" /> : <Plus className="h-5 w-5 text-gray-700" />}
        </div>
      </button>
      <div className={`overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-60 mt-4' : 'max-h-0'}`}>
        <p className="text-gray-600 pl-10">
          {item.answer}
        </p>
      </div>
    </div>
  );
};

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null); // default to all items closed

  const handleToggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-24 bg-white">
      <div className="container mx-auto max-w-screen-2xl px-6 sm:px-12 lg:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <div data-animate="fade-in-right" className="lg:sticky top-28">
            <div className="inline-flex items-center gap-2 border border-gray-200/80 text-gray-700 text-sm font-medium px-4 py-2 rounded-full mb-6">
              <div className="h-6 w-6 rounded-full bg-orange-400 flex items-center justify-center">
                <HelpCircle className="h-4 w-4 text-white" />
              </div>
              Similar questions
            </div>
            <h2 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold text-[#1C1C1C] tracking-tighter leading-tight mb-8">
              Frequently asked questions
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-10 max-w-lg">
              Experience knowledge that's efficient, intelligent, and sustainable. We deliver clear answers for your eco journey.
            </p>
            <a href="#" className="inline-flex items-center bg-brand-green hover:bg-green-700 transition-colors duration-300 text-white rounded-full p-2 text-lg font-semibold group">
              <span className="px-6">Contact us</span>
              <span className="bg-white/20 rounded-full p-3 transform transition-transform group-hover:rotate-45">
                <ArrowRight className="h-6 w-6" />
              </span>
            </a>
          </div>

          <div className="space-y-4">
            {faqData.map((item, index) => (
              <div
                key={item.question}
                data-animate="fade-in-left"
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <AccordionItem
                  item={item}
                  index={index}
                  isOpen={openIndex === index}
                  onToggle={handleToggle}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;


import React, { useState, useEffect } from 'react';
import { Leaf, Menu, X } from 'lucide-react';

const NavLink = ({ href, children }: { href: string, children: React.ReactNode }) => (
  <a href={href} className="text-gray-600 hover:text-gray-900 transition-colors font-medium px-3 py-2 rounded-md">
    {children}
  </a>
);

const Navbar: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [isMenuOpen]);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  return (
    <>
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md">
        <div className="container mx-auto max-w-screen-2xl px-6 sm:px-12 lg:px-14">
          <div className="flex justify-between items-center h-16 lg:h-20">
            <a href="#" className="flex items-center gap-2 text-xl font-bold text-gray-800">
              <Leaf className="h-6 w-6 text-brand-green" />
              <span>Minima</span>
            </a>
            <nav className="hidden lg:flex items-center gap-2">
              <NavLink href="#features">Features</NavLink>
              <NavLink href="#impact">Impact</NavLink>
              <NavLink href="#quiz">Quiz</NavLink>
              <NavLink href="#faq">FAQ</NavLink>
            </nav>
            <div className="flex items-center gap-2">
              <a href="#quiz" className="hidden lg:inline-flex items-center bg-gray-800 hover:bg-gray-900 text-white transition-colors duration-300 rounded-full px-6 py-2.5 text-sm font-semibold">
                <span>Get Started</span>
              </a>
              <button onClick={toggleMenu} className="lg:hidden text-gray-800 p-2" aria-label="Open menu">
                <Menu className="h-6 w-6" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* mobile menu */}
      <div
        className={`fixed inset-0 z-50 transform lg:hidden transition-transform duration-300 ease-in-out ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}
      >
        <div className="absolute inset-0 bg-white/80 backdrop-blur-md" onClick={toggleMenu}></div>
        <div className="absolute right-0 top-0 h-full w-full max-w-sm bg-white p-6 shadow-lg">
          <div className="flex justify-between items-center mb-12">
            <a href="#" className="flex items-center gap-2 text-xl font-bold text-gray-800">
              <Leaf className="h-6 w-6 text-brand-green" />
              <span>Minima</span>
            </a>
            <button onClick={toggleMenu} className="p-2" aria-label="Close menu">
              <X className="h-6 w-6 text-gray-600" />
            </button>
          </div>
          <nav className="flex flex-col items-center gap-y-8 text-2xl font-semibold">
            <a href="#features" onClick={toggleMenu}>Features</a>
            <a href="#impact" onClick={toggleMenu}>Impact</a>
            <a href="#quiz" onClick={toggleMenu}>Quiz</a>
            <a href="#faq" onClick={toggleMenu}>FAQ</a>
            <a href="#quiz" className="mt-8 inline-flex items-center bg-brand-green text-white transition-colors duration-300 rounded-full px-8 py-4 text-lg font-bold">
              <span>Calculate Your Footprint</span>
            </a>
          </nav>
        </div>
      </div>
    </>
  );
};

export default Navbar;
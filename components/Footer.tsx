
import React from 'react';

const SocialIcon = ({ icon: Icon, href, name, isPrimary = false }: { icon: React.ElementType, href: string, name: string, isPrimary?: boolean }) => (
    <a href={href} aria-label={`Follow us on ${name}`} className={`flex items-center justify-center h-10 w-10 rounded-full border transition-all duration-300 ${isPrimary ? 'bg-brand-green border-brand-green text-white hover:bg-green-700' : 'bg-white border-gray-200 text-gray-500 hover:bg-gray-100 hover:text-gray-800'}`}>
        <Icon className="h-5 w-5" />
    </a>
);


const Footer: React.FC = () => {
    return (
        <footer className="bg-[#FDFDFC] pt-24 pb-12">
            <div className="container mx-auto max-w-screen-2xl px-6 sm:px-12 lg:px-14">

                <div className="flex flex-col lg:flex-row justify-between items-end gap-8 mb-12">
                    <h1 className="text-7xl sm:text-8xl md:text-9xl lg:text-[10rem] font-extrabold text-[#1C1C1C] tracking-tighter leading-none -ml-1">
                        Minima
                    </h1>
                    <p className="text-gray-600 leading-relaxed max-w-xs text-left lg:text-right">
                        Learn about your ecological footprint.
                    </p>
                </div>

                <hr className="border-gray-200" />

                {/* footnav */}
                <nav className="flex flex-wrap justify-center lg:justify-between items-center gap-x-8 gap-y-4 my-8 text-gray-700 font-medium">
                    <a href="#features" className="hover:text-black transition-colors">Features</a>
                    <a href="#impact" className="hover:text-black transition-colors">Impact</a>
                    <a href="#quiz" className="hover:text-black transition-colors">Quiz</a>
                    <a href="#faq" className="hover:text-black transition-colors">FAQ</a>
                    <a href="#" className="hover:text-black transition-colors">Contact</a>
                </nav>

                <hr className="border-gray-200" />

                <div className="flex flex-col lg:flex-row justify-between items-center gap-8 pt-8 text-sm text-gray-500">
                    <div className="text-center lg:text-left">
                        <span>Made by Aryan Madan & Mihir Narula</span>
                    </div>

                    <div className="flex gap-6">
                        <a href="#" className="hover:text-black transition-colors">Privacy Policy</a>
                        <a href="#" className="hover:text-black transition-colors">Terms of Service</a>
                    </div>
                </div>

            </div>
        </footer>
    );
};

export default Footer;
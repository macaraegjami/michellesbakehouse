import React, { useState } from 'react';
import LetterLogo from '../assets/letterlogo.png';

const Header = ({ currentPage, setCurrentPage }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleNavClick = (page) => {
    setCurrentPage(page);
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="bg-[#f0e7d8] shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center cursor-pointer" onClick={() => handleNavClick('home')}>
            <img 
              src={LetterLogo} 
              alt="Michelle's Bakehouse" 
              className="h-8 md:h-10 w-auto mr-3"
            />
            <h1 className="text-xl md:text-2xl font-bold text-[#a63a50] hidden sm:block">
              Michelle's Bakehouse
            </h1>
          </div>
          
          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            <button 
              className={`text-[#a1674a] hover:text-[#a63a50] transition duration-300 ${currentPage === 'home' ? 'font-semibold border-b-2 border-[#a63a50]' : ''}`}
              onClick={() => handleNavClick('home')}
            >
              Home
            </button>
            <button 
              className={`text-[#a1674a] hover:text-[#a63a50] transition duration-300 ${currentPage === 'our-story' ? 'font-semibold border-b-2 border-[#a63a50]' : ''}`}
              onClick={() => handleNavClick('our-story')}
            >
              Our Story
            </button>
            <button 
              className={`text-[#a1674a] hover:text-[#a63a50] transition duration-300 ${currentPage === 'services' ? 'font-semibold border-b-2 border-[#a63a50]' : ''}`}
              onClick={() => handleNavClick('services')}
            >
              Services
            </button>
            <button 
              className={`text-[#a1674a] hover:text-[#a63a50] transition duration-300 ${currentPage === 'cakes' ? 'font-semibold border-b-2 border-[#a63a50]' : ''}`}
              onClick={() => handleNavClick('cakes')}
            >
              Cakes & Supplies
            </button>
            <button 
              className={`text-[#a1674a] hover:text-[#a63a50] transition duration-300 ${currentPage === 'tutorials' ? 'font-semibold border-b-2 border-[#a63a50]' : ''}`}
              onClick={() => handleNavClick('tutorials')}
            >
              Tutorials
            </button>
            <button 
              className={`text-[#a1674a] hover:text-[#a63a50] transition duration-300 ${currentPage === 'contact' ? 'font-semibold border-b-2 border-[#a63a50]' : ''}`}
              onClick={() => handleNavClick('contact')}
            >
              Contact
            </button>
          </nav>

          {/* Mobile menu button */}
          <button
            className="md:hidden text-[#a63a50]"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden mt-4 pb-4 border-t border-[#ab9ba6]/30">
            <nav className="flex flex-col space-y-2 pt-4">
              <button 
                className={`text-left py-2 text-[#a1674a] hover:text-[#a63a50] transition duration-300 ${currentPage === 'home' ? 'font-semibold' : ''}`}
                onClick={() => handleNavClick('home')}
              >
                Home
              </button>
              <button 
                className={`text-left py-2 text-[#a1674a] hover:text-[#a63a50] transition duration-300 ${currentPage === 'our-story' ? 'font-semibold' : ''}`}
                onClick={() => handleNavClick('our-story')}
              >
                Our Story
              </button>
              <button 
                className={`text-left py-2 text-[#a1674a] hover:text-[#a63a50] transition duration-300 ${currentPage === 'services' ? 'font-semibold' : ''}`}
                onClick={() => handleNavClick('services')}
              >
                Services
              </button>
              <button 
                className={`text-left py-2 text-[#a1674a] hover:text-[#a63a50] transition duration-300 ${currentPage === 'cakes' ? 'font-semibold' : ''}`}
                onClick={() => handleNavClick('cakes')}
              >
                Cakes & Supplies
              </button>
              <button 
                className={`text-left py-2 text-[#a1674a] hover:text-[#a63a50] transition duration-300 ${currentPage === 'tutorials' ? 'font-semibold' : ''}`}
                onClick={() => handleNavClick('tutorials')}
              >
                Tutorials
              </button>
              <button 
                className={`text-left py-2 text-[#a1674a] hover:text-[#a63a50] transition duration-300 ${currentPage === 'contact' ? 'font-semibold' : ''}`}
                onClick={() => handleNavClick('contact')}
              >
                Contact
              </button>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;

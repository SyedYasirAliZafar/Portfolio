import React, { useState, useEffect } from "react";
import { Code, Menu, X } from "lucide-react";
import { heroData, navLinks } from "../../utils/constants";
import { scrollToSection, useScrollSpy } from "../../hooks/useScrollSpy";

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const activeSection = useScrollSpy(navLinks.map((link) => link.id));

  // Scroll background effect
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Nav button click
  const handleNavClick = (sectionId) => {
    scrollToSection(sectionId);
    setIsMenuOpen(false); // close mobile menu
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 w-full py-4 transition-all duration-300 ${
        isScrolled ? "bg-black/30 backdrop-blur-lg" : "bg-transparent"
      }`}
    >
      <div className="max-w-[1320px] mx-auto px-5 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-4">
          <Code className="w-6 h-6 text-primary" />
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="text-2xl font-bold bg-linear-to-r from-primary via-primary/50 to-primary/30 bg-clip-text text-transparent hover:opacity-80 transition-opacity cursor-pointer"
            aria-label="home"
          >
            {heroData.name.split("").map((char, idx) => (
              <span key={idx}>{char}</span>
            ))}
          </button>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-7">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => handleNavClick(link.id)}
              className={`text-base font-medium transition-all duration-300 cursor-pointer ${
                activeSection === link.id
                  ? "text-white"
                  : "text-white/70 hover:text-white"
              }`}
            >
              {link.name}
            </button>
          ))}
        </div>

        {/* Desktop CTA Button */}
        <div className="hidden md:flex items-center gap-2">
          <button
            onClick={() => handleNavClick("contact")}
            className="px-7 py-3 font-medium text-base rounded-[17px] border border-primary
               bg-gradient-to-r from-primary via-primary/70 to-primary/30 
               text-transparent bg-clip-text
               hover:from-primary/90 hover:via-primary/90 hover:to-primary/90
               hover:text-white
               transition-all duration-500 ease-in-out
               shadow-lg hover:shadow-xl cursor-pointer active:scale-95"
          >
            Hire Me
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <div className="md:hidden mt-1">
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="text-white w-8 h-8 flex items-center justify-center cursor-pointer "
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      <div
        className={`md:hidden bg-black/80 backdrop-blur-lg absolute top-full left-0 w-full py-5 flex flex-col items-center gap-8 mt-15
              transform transition-all duration-500 ease-in-out
              ${isMenuOpen ? "translate-x-0 opacity-100" : "-translate-x-full opacity-0 pointer-events-none"}`}
      >
        {navLinks.map((link) => (
          <button
            key={link.id}
            onClick={() => handleNavClick(link.id)}
            className={`font-medium text-lg transition-all duration-300 cursor-pointer ${
              activeSection === link.id
                ? "text-white"
                : "text-white/70 hover:text-white"
            }`}
          >
            {link.name}
          </button>
        ))}

        <button
          onClick={() => handleNavClick("contact")}
          className="mt-3 px-7 py-3 font-medium text-base rounded-[17px] border border-primary
               bg-gradient-to-r from-primary via-primary/70 to-primary/30 
               text-transparent bg-clip-text
               hover:from-primary/90 hover:via-primary/90 hover:to-primary/90
               hover:text-white
               transition-all duration-500 ease-in-out
               shadow-lg hover:shadow-xl"
        >
          Hire Me
        </button>
      </div>
    </nav>
  );
}

export default Navbar;

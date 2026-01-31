// src/components/Header.js
import React, { useState } from "react";
import { School, Menu, X } from "lucide-react";
import LanguageToggle from "./LanguageToggle";

export default function Header({ language, toggleLanguage, onNav }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { id: "home", label: language === "ta" ? "முகப்பு" : "Home" },
    { id: "about", label: language === "ta" ? "பற்றி" : "About" },
    { id: "highlights", label: language === "ta" ? "சிறப்பம்சங்கள்" : "Highlights" },
    { id: "history", label: language === "ta" ? "வரலாறு" : "History" },
    { id: "contact", label: language === "ta" ? "தொடர்பு" : "Contact" },
  ];

  const handleNavClick = (e, sectionId) => {
    e.preventDefault();

    if (sectionId === "home") {
      // Always navigate back to the homepage from any route
      onNav("/");
    } else if (sectionId === "contact") {
      // Your Layout handles this: go to "/" then smooth scroll to #contact
      onNav("contact");
    } else {
      // Scroll to in-page section if present (works when already on Home)
      document.getElementById(sectionId)?.scrollIntoView({
        behavior: "smooth",
      });
    }

    setIsMenuOpen(false);
  };

  return (
    <header className="bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-gray-200/80">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-2 text-2xl font-bold font-serif text-[#1B2A49]">
          <School size={28} /> {language === "ta" ? "ஊராட்சி ஒன்றிய தொடக்கப்பள்ளி, கொண்டலூர்" : "Panchayat Union Primary School,Kondaloor"}
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex space-x-8 items-center">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={link.id === "home" ? "/" : `#${link.id}`}
              onClick={(e) => handleNavClick(e, link.id)}
              className="text-gray-700 hover:text-[#1B2A49] font-semibold transition-colors"
            >
              {link.label}
            </a>
          ))}
          <LanguageToggle language={language} toggleLanguage={toggleLanguage} />
        </nav>

        {/* Mobile Menu */}
        <div className="md:hidden flex items-center">
          <div className="mr-4">
            <LanguageToggle language={language} toggleLanguage={toggleLanguage} />
          </div>
          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-gray-700">
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <div className="md:hidden bg-white/95 py-4 border-t border-gray-200">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={link.id === "home" ? "/" : `#${link.id}`}
              onClick={(e) => handleNavClick(e, link.id)}
              className="block px-6 py-2 text-gray-700 hover:bg-gray-100 rounded-md"
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}

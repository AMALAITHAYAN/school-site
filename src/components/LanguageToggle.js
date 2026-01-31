// src/components/LanguageToggle.js
import React from "react";

export default function LanguageToggle({ language, toggleLanguage }) {
  return (
    <div className="flex items-center cursor-pointer">
      <span className={`text-sm font-semibold mr-2 ${language === "en" ? "text-[#1B2A49]" : "text-gray-400"}`}>EN</span>
      <label htmlFor="language-toggle" className="relative inline-block w-10 h-5 bg-gray-300 rounded-full">
        <input
          id="language-toggle"
          type="checkbox"
          className="absolute w-0 h-0 opacity-0"
          onChange={toggleLanguage}
          checked={language === "ta"}
        />
        <span className={`absolute top-0.5 left-0.5 w-4 h-4 bg-[#1B2A49] rounded-full transition-transform duration-300 ${language === "ta" ? "translate-x-5" : ""}`} />
      </label>
      <span className={`text-sm font-semibold ml-2 ${language === "ta" ? "text-[#1B2A49]" : "text-gray-400"}`}>TA</span>
    </div>
  );
}

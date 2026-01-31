// src/components/Footer.js
import React from "react";

export default function Footer({ language, onRoute }) {
  const t = {
    motto: language === "ta"
      ? "கிராமப்புற கனவுகளை மேம்படுத்துதல், ஒரு நேரத்தில் ஒரு மாணவர்."
      : "Empowering Rural Dreams, One Student at a Time.",
    contact: language === "ta" ? "தொடர்பு கொள்ள" : "Contact Us",
    links: language === "ta" ? "விரைவு இணைப்புகள்" : "Quick Links",
    about: language === "ta" ? "எங்களைப் பற்றி" : "About Us",
    highlights: language === "ta" ? "சிறப்பம்சங்கள்" : "Highlights",
    admissions: language === "ta" ? "சேர்க்கை" : "Admissions",
    school: language === "ta" ? "ஜி.கே. அரசு பள்ளி" : "G.K. Govt. School",
  };

  return (
    <footer className="bg-[#1B2A49] text-white">
      <div className="container mx-auto px-6 py-12">
        <div className="grid md:grid-cols-3 gap-8 text-center md:text-left">
          <div>
            <h3 className="text-xl font-bold font-serif text-[#F4C542] mb-4">{t.school}</h3>
            <p className="text-gray-300">{t.motto}</p>
          </div>
          <div>
            <h3 className="text-xl font-bold font-serif text-[#F4C542] mb-4">{t.contact}</h3>
            <p className="text-gray-300">Main Road, Kovilpatti Village,</p>
            <p className="text-gray-300">Madurai, Tamil Nadu - 625001</p>
            <p className="text-gray-300 mt-2">Email: contact@gkgovtschool.edu</p>
          </div>
          <div>
            <h3 className="text-xl font-bold font-serif text-[#F4C542] mb-4">{t.links}</h3>
            <ul className="space-y-2">
              <li><a href="#about" className="text-gray-300 hover:text-[#F4C542]">{t.about}</a></li>
              <li><a href="#highlights" className="text-gray-300 hover:text-[#F4C542]">{t.highlights}</a></li>
              <li>
                <button onClick={() => onRoute("/admissions")}
                        className="text-left text-gray-300 hover:text-[#F4C542]">
                  {t.admissions}
                </button>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-12 text-center text-gray-400">
          © {new Date().getFullYear()} {t.school}. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}

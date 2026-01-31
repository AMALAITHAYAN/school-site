// src/components/Layout.js
import React, { useState } from "react";
import Header from "./Header";
import Footer from "./Footer";
import { useNavigate } from "react-router-dom";

export default function Layout({ children }) {
  const [language, setLanguage] = useState("en");
  const navigate = useNavigate();

  const toggleLanguage = () => setLanguage(prev => (prev === "en" ? "ta" : "en"));

  const onRoute = (path) => {
    if (path === "contact") {
      navigate("/");
      setTimeout(() => {
        document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
      }, 50);
    } else {
      navigate(path);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Header language={language} toggleLanguage={toggleLanguage} onNav={onRoute} />
      <main className="flex-grow">{children}</main>
      <Footer language={language} onRoute={onRoute} />
    </div>
  );
}

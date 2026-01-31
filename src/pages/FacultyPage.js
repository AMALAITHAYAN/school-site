// src/pages/FacultyPage.js
import React from "react";
import Layout from "../components/Layout";

export default function FacultyPage() {
  const faculty = [
    { name: "Mrs. Anitha S.", subject: "Mathematics", img: "https://placehold.co/200x200/1B2A49/F4C542?text=A" },
    { name: "Mr. Ravi K.", subject: "Science", img: "https://placehold.co/200x200/047857/ffffff?text=R" },
    { name: "Mrs. Lakshmi M.", subject: "English", img: "https://placehold.co/200x200/F4C542/1B2A49?text=L" },
  ];

  return (
    <Layout>
      <div className="min-h-screen bg-[#F9F9F9] py-16 px-6">
        <h1 className="text-4xl font-bold font-serif text-[#1B2A49] text-center mb-12">
          Meet Our Faculty
        </h1>
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {faculty.map((f, idx) => (
            <div key={idx} className="bg-white rounded-lg p-6 shadow hover:shadow-lg border text-center">
              <img src={f.img} alt={f.name} className="w-32 h-32 rounded-full mx-auto mb-4" />
              <h2 className="text-xl font-bold text-[#1B2A49]">{f.name}</h2>
              <p className="text-gray-600">{f.subject}</p>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
}

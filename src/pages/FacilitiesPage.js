// src/pages/FacilitiesPage.js
import React from "react";
import Layout from "../components/Layout";

export default function FacilitiesPage() {
  const facilities = [
    "Modern Science Laboratories",
    "Digital Smart Classrooms",
    "Sports Ground & Indoor Stadium",
    "Library with 10,000+ Books",
  ];

  return (
    <Layout>
      <div className="min-h-screen bg-[#F9F9F9] py-16 px-6">
        <h1 className="text-4xl font-bold font-serif text-[#1B2A49] text-center mb-10">
          Campus & Facilities
        </h1>
        <ul className="max-w-3xl mx-auto space-y-6">
          {facilities.map((f, i) => (
            <li key={i} className="bg-white p-6 rounded-lg shadow hover:shadow-md border text-lg">
              {f}
            </li>
          ))}
        </ul>
      </div>
    </Layout>
  );
}

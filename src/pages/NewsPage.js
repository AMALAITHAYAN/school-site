// src/pages/NewsPage.js
import React from "react";
import Layout from "../components/Layout";

export default function NewsPage() {
  const news = [
    { title: "School wins State Science Fair", date: "July 2024" },
    { title: "Annual Sports Day Celebrations", date: "March 2024" },
  ];

  return (
    <Layout>
      <div className="min-h-screen bg-[#F9F9F9] py-16 px-6">
        <h1 className="text-4xl font-bold font-serif text-[#1B2A49] text-center mb-10">
          Latest News
        </h1>
        <div className="max-w-3xl mx-auto space-y-6">
          {news.map((n, i) => (
            <div key={i} className="bg-white p-6 rounded-lg shadow border">
              <h2 className="text-xl font-semibold text-[#1B2A49]">{n.title}</h2>
              <p className="text-gray-500">{n.date}</p>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
}

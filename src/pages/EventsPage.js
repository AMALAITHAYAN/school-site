// src/pages/EventsPage.js
import React from "react";
import Layout from "../components/Layout";

export default function EventsPage() {
  const events = [
    { name: "Independence Day Celebration", date: "15th Aug 2024" },
    { name: "Annual Day Function", date: "20th Dec 2024" },
  ];

  return (
    <Layout>
      <div className="min-h-screen bg-[#F9F9F9] py-16 px-6">
        <h1 className="text-4xl font-bold font-serif text-[#1B2A49] text-center mb-10">
          Upcoming Events
        </h1>
        <div className="max-w-3xl mx-auto space-y-6">
          {events.map((e, i) => (
            <div key={i} className="bg-white p-6 rounded-lg shadow border">
              <h2 className="text-xl font-semibold text-[#1B2A49]">{e.name}</h2>
              <p className="text-gray-500">{e.date}</p>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
}

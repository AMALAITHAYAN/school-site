// src/pages/AlumniPage.js
import React from "react";
import Layout from "../components/Layout";

export default function AlumniPage() {
  return (
    <Layout>
      <div className="min-h-screen bg-[#F9F9F9] py-16 px-6">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold font-serif text-[#1B2A49] text-center mb-8">
            Alumni Spotlight
          </h1>
          <p className="text-lg text-gray-700 leading-relaxed text-center mb-10">
            Our alumni have gone on to become leaders, innovators, and changemakers
            across the globe. Here we celebrate their journeys.
          </p>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white rounded-lg p-6 shadow">
              <h2 className="text-xl font-bold text-[#1B2A49] mb-2">Dr. Priya Narayan</h2>
              <p className="text-gray-600">Neuroscientist at Stanford University</p>
            </div>
            <div className="bg-white rounded-lg p-6 shadow">
              <h2 className="text-xl font-bold text-[#1B2A49] mb-2">Mr. Arun Kumar</h2>
              <p className="text-gray-600">IAS Officer, Govt. of Tamil Nadu</p>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}

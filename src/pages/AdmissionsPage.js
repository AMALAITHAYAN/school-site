// src/pages/AdmissionsPage.js
import React from "react";
import Layout from "../components/Layout";

export default function AdmissionsPage() {
  return (
    <Layout>
      <div className="min-h-screen bg-[#F9F9F9] py-16 px-6">
        <div className="max-w-4xl mx-auto bg-white rounded-lg shadow p-10 border">
          <h1 className="text-4xl font-bold font-serif text-[#1B2A49] mb-6">
            Admissions Information
          </h1>
          <p className="text-lg text-gray-700 leading-relaxed mb-6">
            Admissions are open for the academic year 2025–2026. Parents can collect
            application forms from the school office or download them from the official
            website. The process is transparent and strictly merit-based.
          </p>
          <ul className="list-disc pl-6 space-y-2 text-gray-700">
            <li>Application forms available from March 1, 2025</li>
            <li>Last date for submission: March 31, 2025</li>
            <li>Entrance test for Classes VI–IX: April 15, 2025</li>
            <li>Merit list publication: April 25, 2025</li>
          </ul>
        </div>
      </div>
    </Layout>
  );
}

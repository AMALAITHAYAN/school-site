// src/App.js
import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

import HomePage from './pages/HomePage';
import HeadmasterProfilePage from './pages/HeadmasterProfilePage';
import FacultyPage from './pages/FacultyPage';
import AlumniPage from './pages/AlumniPage';
import FacilitiesPage from './pages/FacilitiesPage';
import NewsPage from './pages/NewsPage';
import EventsPage from './pages/EventsPage';
import AdmissionsPage from './pages/AdmissionsPage';
import DetailsPage from './pages/detailspage'; // NEW

import './index.css';

function App() {
  return (
    <div className="App">
      <Routes>
        {/* Home (single-page sections live inside HomePage) */}
        <Route path="/" element={<HomePage />} />

        {/* Standalone pages navigated from HomePage buttons */}
        <Route path="/headmaster" element={<HeadmasterProfilePage />} />
        <Route path="/faculty" element={<FacultyPage />} />
        <Route path="/alumni" element={<AlumniPage />} />
        <Route path="/facilities" element={<FacilitiesPage />} />
        <Route path="/news" element={<NewsPage />} />
        <Route path="/events" element={<EventsPage />} />
        <Route path="/admissions" element={<AdmissionsPage />} />
          <Route path="/Aboutthetrip" element={<DetailsPage />} />

        {/* Catch-all -> home */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
}

export default App;

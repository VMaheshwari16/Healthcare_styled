import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navigation from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import Patients from "./pages/Patients";
import Doctors from "./pages/Doctors";
import Appointments from "./pages/Appointments";

import { PatientProvider } from "./context/patientContext";

function App() {
  return (
    <PatientProvider>
      <BrowserRouter>

        {/* Top Navigation */}
        <Navigation />

        {/* Page Routes */}
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/patients" element={<Patients />} />
          <Route path="/doctors" element={<Doctors />} />
          <Route path="/appointments" element={<Appointments />} />
        </Routes>

      </BrowserRouter>
    </PatientProvider>
  );
}

export default App;
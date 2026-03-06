import React, { createContext, useState, useEffect } from "react";

export const PatientContext = createContext();

export const PatientProvider = ({ children }) => {

  const [patients, setPatients] = useState([]);
  const [appointments, setAppointments] = useState([]); // IMPORTANT

  useEffect(() => {
    const storedPatients = JSON.parse(localStorage.getItem("patients"));
    if (storedPatients) setPatients(storedPatients);
  }, []);

  useEffect(() => {
    localStorage.setItem("patients", JSON.stringify(patients));
  }, [patients]);

  const addPatient = (patient) => {
    setPatients([...patients, patient]);
  };

  const deletePatient = (id) => {
    setPatients(patients.filter((p) => p.id !== id));
  };

  return (
    <PatientContext.Provider
      value={{
        patients,
        addPatient,
        deletePatient,
        appointments,
        setAppointments
      }}
    >
      {children}
    </PatientContext.Provider>
  );
};
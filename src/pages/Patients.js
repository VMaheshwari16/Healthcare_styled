import React, { useState, useMemo, useContext, useCallback } from "react";
import { Form } from "react-bootstrap";

import { PatientContext } from "../context/patientContext";
import PatientForm from "../components/PatientForm";
import PatientList from "../components/PatientList";
import { PageContainer, Title } from "../styles/Layout";

function Patients() {

  const { patients, deletePatient } = useContext(PatientContext);

  const [search, setSearch] = useState("");

  // filter patients
  const filteredPatients = useMemo(() => {
    return patients.filter((p) =>
      p.name.toLowerCase().includes(search.toLowerCase())
    );
  }, [patients, search]);

  // stable delete function
  const handleDelete = useCallback((id) => {
    deletePatient(id);
  }, [deletePatient]);

  return (
    <PageContainer>

      <Title>Patients</Title>

      <Form.Control
        placeholder="Search Patient"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ marginBottom: "20px", width: "300px" }}
      />

      <PatientForm />

      <PatientList
        patients={filteredPatients}
        onDelete={handleDelete}
      />

    </PageContainer>
  );
}

export default Patients;
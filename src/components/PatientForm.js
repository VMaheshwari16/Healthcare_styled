import React, { useState, useContext, useRef } from "react";
import { message } from "antd";
import { PatientContext } from "../context/patientContext";

import {
  FormRow,
  InputField,
  SubmitButton
} from "../styles/Layout";

function PatientForm() {

  const { addPatient, patients } = useContext(PatientContext);

  const nameRef = useRef();

  const [name, setName] = useState("");
  const [age, setAge] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name || !age) {
      message.error("Please fill all fields");
      return;
    }

    // Duplicate check
    const exists = patients.some(
      (p) => p.name.toLowerCase() === name.toLowerCase()
    );

    if (exists) {
      message.warning("Patient already exists");
      nameRef.current.focus();
      return;
    }

    const newPatient = {
      id: Date.now(),
      name,
      age
    };

    addPatient(newPatient);

    message.success("Patient added successfully");

    setName("");
    setAge("");

    nameRef.current.focus();
  };

  return (
    <form onSubmit={handleSubmit}>

      <FormRow>

        <InputField
          ref={nameRef}
          placeholder="Patient Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <InputField
          placeholder="Age"
          value={age}
          onChange={(e) => setAge(e.target.value)}
        />

        <SubmitButton type="submit">
          Add Patient
        </SubmitButton>

      </FormRow>

    </form>
  );
}

export default PatientForm;
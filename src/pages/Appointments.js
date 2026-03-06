import React, { useState, useContext, useMemo } from "react";
import { Select, DatePicker, Button, Table, Input, message } from "antd";
import { PageContainer, Title } from "../styles/Layout";
import { PatientContext } from "../context/patientContext";
import doctors from "../data/doctors";

function Appointments() {

  const { patients, appointments, setAppointments } = useContext(PatientContext);

  const [patient, setPatient] = useState(null);
  const [doctor, setDoctor] = useState(null);
  const [date, setDate] = useState(null);
  const [search, setSearch] = useState("");

  // filter patients who already booked
  const availablePatients = useMemo(() => {
    return patients.filter(
      (p) => !appointments.some((a) => a.patient === p.name)
    );
  }, [patients, appointments]);

  // search appointments
  const filteredAppointments = useMemo(() => {
    return appointments.filter((a) =>
      a.patient.toLowerCase().includes(search.toLowerCase())
    );
  }, [search, appointments]);

  const handleBooking = () => {

    if (!patient || !doctor || !date) {
      message.error("Please select patient, doctor and date");
      return;
    }

    const alreadyBooked = appointments.some(
      (a) => a.patient === patient
    );

    if (alreadyBooked) {
      message.error("This patient already has an appointment");
      return;
    }

    const newAppointment = {
      id: Date.now(),
      patient,
      doctor,
      date: date.format("YYYY-MM-DD")
    };

    setAppointments([...appointments, newAppointment]);

    message.success("Appointment booked successfully");

    setPatient(null);
    setDoctor(null);
    setDate(null);
  };

  const cancelAppointment = (id) => {
    setAppointments(appointments.filter((a) => a.id !== id));
    message.success("Appointment cancelled");
  };

  const columns = [
    { title: "Patient", dataIndex: "patient" },
    { title: "Doctor", dataIndex: "doctor" },
    { title: "Date", dataIndex: "date" },
    {
      title: "Action",
      render: (_, record) => (
        <Button danger onClick={() => cancelAppointment(record.id)}>
          Cancel
        </Button>
      )
    }
  ];

  return (
    <PageContainer>

      <Title>Book Appointment</Title>

      <Select
        placeholder="Select Patient"
        style={{ width: 250, marginBottom: 20 }}
        value={patient}
        onChange={(value) => setPatient(value)}
        options={availablePatients.map((p) => ({
          value: p.name,
          label: p.name
        }))}
      />

      <br />

      <Select
        placeholder="Select Doctor"
        style={{ width: 250, marginBottom: 20 }}
        value={doctor}
        onChange={(value) => setDoctor(value)}
        options={doctors.map((d) => ({
          value: d.name,
          label: d.name
        }))}
      />

      <br />

      <DatePicker
        style={{ marginBottom: 20 }}
        value={date}
        onChange={(value) => setDate(value)}
      />

      <br />

      <Button type="primary" onClick={handleBooking}>
        Book Appointment
      </Button>

      <br /><br />

      <Title>Appointment List</Title>

      <Input
        placeholder="Search appointment"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ width: 300, marginBottom: 20 }}
      />

      <Table
        columns={columns}
        dataSource={filteredAppointments}
        rowKey="id"
        pagination={{ pageSize: 4 }}
      />

    </PageContainer>
  );
}

export default Appointments;
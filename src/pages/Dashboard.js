import React, { useContext } from "react";
import { Card, Row, Col } from "react-bootstrap";
import { PatientContext } from "../context/patientContext";
import { PageContainer, Title, StatCard } from "../styles/Layout";
import doctors from "../data/doctors";

function Dashboard() {

  const { patients, appointments } = useContext(PatientContext);

  const today = new Date().toISOString().split("T")[0];

  const todayAppointments = appointments.filter(
    (a) => a.date === today
  );

  const doctorStats = doctors.map((d) => ({
    doctor: d.name,
    count: appointments.filter((a) => a.doctor === d.name).length
  }));

  return (
    <PageContainer>

      <Title>Dashboard</Title>

      <Row>

        <Col md={3}>
        <StatCard color="#1677ff">
          <Card.Body>
            <Card.Title>Total Patients</Card.Title>
            <h3>{patients.length}</h3>
          </Card.Body>
        </StatCard>
        </Col>

        <Col md={3}>
        <StatCard color="#52c41a">
          <Card.Body>
            <Card.Title>Total Patients</Card.Title>
            <h3>{patients.length}</h3>
          </Card.Body>
        </StatCard>
        </Col>

        <Col md={3}>
        <StatCard color="#faed3a">
          <Card.Body>
            <Card.Title>Total Patients</Card.Title>
            <h3>{patients.length}</h3>
          </Card.Body>
        </StatCard>
        </Col>


      </Row>

      <br />

      <Title>Doctor Statistics</Title>

      <Row>

        {doctorStats.map((d) => (
          <Col md={3} key={d.doctor}>
            <Card>
              <Card.Body>
                <Card.Title>{d.doctor}</Card.Title>
                <h4>{d.count} Appointments</h4>
              </Card.Body>
            </Card>
          </Col>
        ))}

      </Row>

    </PageContainer>
  );
}

export default Dashboard;
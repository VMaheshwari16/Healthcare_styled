import React from "react";
import { Card, Row, Col, Button, Badge } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import doctors from "../data/doctors";

function DoctorList() {

  const navigate = useNavigate();

  const bookAppointment = () => {
    navigate("/appointments");
  };

  return (
    <Row>

      {doctors.map((doctor) => (

        <Col md={3} key={doctor.id} style={{ marginBottom: "20px" }}>

          <Card>

            <Card.Body>

              <Card.Title>
                {doctor.name}
              </Card.Title>

              <Badge bg="info" style={{ marginBottom: "10px" }}>
                {doctor.specialization}
              </Badge>

              <br />

              <Button
                variant="primary"
                size="sm"
                onClick={bookAppointment}
              >
                Book Appointment
              </Button>

            </Card.Body>

          </Card>

        </Col>

      ))}

    </Row>
  );
}

export default DoctorList;
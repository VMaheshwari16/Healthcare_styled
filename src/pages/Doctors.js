import React from "react";
import DoctorList from "../components/DoctorList";
import { PageContainer, Title } from "../styles/Layout";

function Doctors() {

  return (
    <PageContainer>

      <Title>Doctors</Title>

      <DoctorList />

    </PageContainer>
  );
}

export default Doctors;
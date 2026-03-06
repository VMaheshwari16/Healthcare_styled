import React from "react";
import { Table, Button } from "antd";
import { message } from "antd";
import {DangerButton} from "../styles/Layout";

const PatientList = React.memo(({ patients, onDelete }) => {

  const handleDelete = (id) => {
    onDelete(id);
    message.success("Patient deleted");
  };

  const columns = [
    {
      title: "Name",
      dataIndex: "name"
    },
    {
      title: "Age",
      dataIndex: "age"
    },
    {
      title: "Action",
      render: (_, record) => (
        <DangerButton danger onClick={() => handleDelete(record.id)}>
          Delete
        </DangerButton>
      )
    }
  ];

  return (
    <Table
      columns={columns}
      dataSource={patients}
      rowKey="id"
      pagination={{ pageSize: 4 }}
    />
  );
});

export default PatientList;
import styled from "styled-components";
import { Card } from "react-bootstrap";

export const PageContainer = styled.div`
  padding: 30px;
`;

export const Title = styled.h2`
  margin-bottom: 20px;
`;

export const FormRow = styled.div`
  display: flex;
  gap: 15px;
  margin-bottom: 15px;
`;

export const InputField = styled.input`
  width: 200px;
  padding: 8px;
  border-radius: 5px;
  border: 1px solid #ccc;

  &:focus {
    outline: none;
    border-color: #1677ff;
  }
`;

export const SubmitButton = styled.button`
  padding: 8px 15px;
  background: #1677ff;
  color: white;
  border: none;
  border-radius: 5px;
  cursor: pointer;

  &:hover {
    background: #0958d9;
  }
`;


export const StatCard = styled(Card)`
  border-left: 6px solid ${(props) => props.color || "#1677ff"};
  transition: transform 0.2s;

  &:hover {
    transform: translateY(-3px);
  }
`;

export const PrimaryButton = styled.button`
  padding: 8px 16px;
  border-radius: 6px;
  border: none;
  cursor: pointer;
`;

export const DangerButton = styled(PrimaryButton)`
  background: #ff4d4f;
  color: white;
`;

export const SuccessButton = styled(PrimaryButton)`
  background: #52c41a;
  color: white;
`;
import { Alert } from "react-bootstrap";

export const InfoAlert = ({ text }: { text: string }) => {
  return (
    <Alert variant="info" className="d-flex">
      <i className="bi bi-info-circle" aria-hidden="true" />{" "}
      <div className="px-1"></div> {text}
    </Alert>
  );
};

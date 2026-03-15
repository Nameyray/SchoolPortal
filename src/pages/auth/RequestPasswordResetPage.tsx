import { useEffect } from "react";
import { Col, Row } from "react-bootstrap";
import { useAuth } from "../../contexts/AuthContext";
import { AuthPage } from "../../model/Model";
import RequestPasswordResetForm from "./partials/RequestPasswordResetForm";

const RequestPasswordResetPage = () => {
  const { setCurrentAuthPage } = useAuth();

  useEffect(() => {
    setCurrentAuthPage(AuthPage.RESET_PASSWORD_REQUEST);
  }, []);

  return (
    <div className="text-center">
      <h1>Forgot Password?</h1>
      <p className="text-muted">Request secure link to access your portal</p>
      <Row>
        <Col md={2}></Col>
        <Col md={8}>
          <div className="text-start mt-3">
            <RequestPasswordResetForm />
          </div>
        </Col>
        <Col md={2}></Col>
      </Row>
    </div>
  );
};
export default RequestPasswordResetPage;

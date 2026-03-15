import { useEffect } from "react";
import { Col, Row } from "react-bootstrap";
import { useAuth } from "../../contexts/AuthContext";
import { AuthPage } from "../../model/Model";
import NewPasswordPageForm from "./partials/NewPasswordPageForm";

const NewPasswordPage = () => {
  const { setCurrentAuthPage } = useAuth();

  useEffect(() => {
    setCurrentAuthPage(AuthPage.RESET_PASSWORD);
  }, []);

  return (
    <div className="text-center">
      <h1>Secure Your Account</h1>
      <p className="text-muted">Protect student information.</p>
      <Row>
        <Col md={2}></Col>
        <Col md={8}>
          <div className="text-start">
            <NewPasswordPageForm />
          </div>
        </Col>
        <Col md={2}></Col>
      </Row>
    </div>
  );
};
export default NewPasswordPage;

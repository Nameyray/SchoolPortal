import { Fragment, useEffect } from "react";
import { Col, Row } from "react-bootstrap";
import { useAuth } from "../../contexts/AuthContext";
import { AuthPage } from "../../model/Model";
import LoginForm from "./partials/LoginForm";

const LoginPage = () => {
  const { setCurrentAuthPage } = useAuth();

  useEffect(() => {
    setCurrentAuthPage(AuthPage.LOGIN);
  }, []);

  return (
    <Fragment>
      <div className="text-center">
        <h1>Welcome Back Guardian</h1>
        <p className="text-muted">Access your child's data</p>
        <Row>
          <Col md={2}></Col>
          <Col md={8}>
            <div className="text-start">
              <LoginForm />
            </div>
          </Col>
          <Col md={2}></Col>
        </Row>
      </div>
    </Fragment>
  );
};
export default LoginPage;

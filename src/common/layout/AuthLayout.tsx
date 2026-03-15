import { useMemo } from "react";
import { Col, Row } from "react-bootstrap";
import { Navigate, Outlet } from "react-router-dom";
import loginBgImage from "../../assets/images/auth/login.webp";
import newPasswordBgImage from "../../assets/images/auth/new-password.webp";
import passwordResetRequestBgImage from "../../assets/images/auth/password-reset-request.webp";
import logoSandbox from "../../assets/images/logo/logo-sandbox.webp";
import logo from "../../assets/images/logo/logo.jpeg";
import { useAuth } from "../../contexts/AuthContext";
import { getLoginResponse } from "../../lib/Helpers";
import { AuthPage } from "../../model/Model";
import { APP_ROUTES } from "../../utils/Routes";
const sandboxApp: string = import.meta.env.VITE_SANDBOX_APP;

const AuthLayout = () => {
  const { currentAuthPage } = useAuth();

  const currentBgImage = useMemo(() => {
    if (!currentAuthPage) return loginBgImage;

    if (currentAuthPage === AuthPage.RESET_PASSWORD) {
      return newPasswordBgImage;
    } else if (currentAuthPage === AuthPage.RESET_PASSWORD_REQUEST) {
      return passwordResetRequestBgImage;
    }

    return loginBgImage;
  }, [currentAuthPage]);

  const isAuthenticated = !!getLoginResponse();

  if (isAuthenticated) {
    // Redirect to dashboard if already logged in
    return <Navigate to={APP_ROUTES.PRIVATE.DASHBOARD} replace />;
  }

  return (
    <Row className="auth-layout">
      <Col xs={12} lg={6} className="p-5">
        <div className="d-flex flex-column justify-content-center align-items-center vh-100">
          <img
            src={sandboxApp === "true" ? logoSandbox : logo}
            className="mb-4"
            alt="Logo"
          />
          <div className="text-center w-100">
            <Outlet />
          </div>
        </div>
      </Col>
      <Col
        lg={6}
        className="d-none d-lg-block auth-bg"
        style={{
          backgroundImage: `url(${currentBgImage})`,
          minHeight: "100vh",
        }}
      ></Col>
    </Row>
  );
};
export default AuthLayout;

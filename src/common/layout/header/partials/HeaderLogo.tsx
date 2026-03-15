import { Navbar } from "react-bootstrap";
import logoSandbox from "../../../../assets/images/logo/logo-sandbox.webp";
import logo from "../../../../assets/images/logo/logo.jpeg";
import { appName } from "../../../../lib/Helpers";
const sandboxApp: string = import.meta.env.VITE_SANDBOX_APP;

const HeaderLogo = () => {
  return (
    <Navbar.Brand href="#home" className="d-flex align-items-center">
      <img
        src={sandboxApp === "true" ? logoSandbox : logo}
        height="40"
        className="d-inline-block align-top"
        alt="School Logo"
      />
      <span className="ms-1 color-green-custom fw-bold">{appName}</span>
    </Navbar.Brand>
  );
};
export default HeaderLogo;

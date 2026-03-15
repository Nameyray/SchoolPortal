import { faBars } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useState } from "react";
import { Container, Nav, Navbar, Offcanvas } from "react-bootstrap";
import { APP_ROUTES } from "../../../utils/Routes";
import "./header.css";
import HeaderLogo from "./partials/HeaderLogo";
import HeaderNav from "./partials/HeaderNav";
import UserProfile from "./partials/UserProfile";

const MainHeader = () => {
  const [showOffcanvas, setShowOffcanvas] = useState(false);

  const handleClose = () => setShowOffcanvas(false);
  const handleShow = () => setShowOffcanvas(true);

  return (
    <Navbar
      expand="lg"
      bg="white"
      className="border-bottom sticky-top py-2 shadow-sm custom-header"
    >
      <Container fluid>
        {/* Logo */}
        <HeaderLogo />

        {/* Hamburger Toggle */}
        <Navbar.Toggle
          aria-controls="offcanvasNavbar-expand-lg"
          onClick={handleShow} // show offcanvas on toggle
        >
          <FontAwesomeIcon icon={faBars} />
        </Navbar.Toggle>

        {/* Offcanvas */}
        <Navbar.Offcanvas
          show={showOffcanvas} // controlled by state
          onHide={handleClose} // called when backdrop or close button clicked
          id="offcanvasNavbar-expand-lg"
          aria-labelledby="offcanvasNavbarLabel-expand-lg"
          placement="start"
        >
          <Offcanvas.Header closeButton>
            <Offcanvas.Title id="offcanvasNavbarLabel-expand-lg">
              Menu
            </Offcanvas.Title>
          </Offcanvas.Header>

          <Offcanvas.Body>
            <HeaderNav onLinkClick={handleClose} /> {/* hide on menu click */}
            <div className="d-lg-none border-top pt-3">
              <UserProfile />
            </div>
            <Nav className="flex-column d-lg-none mt-3 border-top pt-3">
              <span className="text-muted small fw-bold mb-2">ACCOUNT</span>
              <Nav.Link href={APP_ROUTES.AUTH.LOGOUT}>Sign out</Nav.Link>
            </Nav>
          </Offcanvas.Body>
        </Navbar.Offcanvas>

        {/* Desktop user profile */}
        <div className="d-none d-lg-block">
          <UserProfile />
        </div>
      </Container>
    </Navbar>
  );
};

export default MainHeader;

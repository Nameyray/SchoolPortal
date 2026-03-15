import { Nav } from "react-bootstrap";
import { NavLink, useLocation } from "react-router-dom";
import { APP_ROUTES } from "../../../../utils/Routes";

const MenuItems = [
  { title: "Home", to: APP_ROUTES.PRIVATE.DASHBOARD },
  { title: "Fees", to: APP_ROUTES.PRIVATE.FEES },
  { title: "Performance", to: APP_ROUTES.PRIVATE.PERFORMANCE },
  { title: "Attendance", to: APP_ROUTES.PRIVATE.ATTENDANCE },
];

interface HeaderNavProps {
  onLinkClick?: () => void;
}

interface HeaderNavProps {
  onLinkClick?: () => void;
}

const HeaderNav: React.FC<HeaderNavProps> = ({ onLinkClick }) => {
  const location = useLocation();

  return (
    <Nav className="mx-auto fw-semibold fs-15">
      {MenuItems.map((menuItem, index) => {
        const isActive = location.pathname === menuItem.to;

        return (
          <Nav.Link
            key={index}
            as={NavLink}
            to={menuItem.to}
            className={`px-3 ${isActive ? "active-link" : ""}`}
            onClick={onLinkClick} // close offcanvas
          >
            {menuItem.title}
          </Nav.Link>
        );
      })}
    </Nav>
  );
};

export default HeaderNav;

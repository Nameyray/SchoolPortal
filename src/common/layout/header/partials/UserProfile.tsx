import { Image, NavDropdown } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import guardianProfileImage from "../../../../assets/images/profile/guardian-profile.webp";
import { APP_ROUTES } from "../../../../utils/Routes";

const UserProfile = () => {
  const navigate = useNavigate();
  return (
    <>
      <div className="d-none d-lg-flex align-items-center">
        <NavDropdown
          title={<Image src={guardianProfileImage} roundedCircle alt="user" />}
          id="user-dropdown-desktop"
          align="end"
        >
          <NavDropdown.Item
            href="#"
            onClick={() => navigate(APP_ROUTES.AUTH.LOGOUT)}
          >
            Sign out
          </NavDropdown.Item>
        </NavDropdown>
      </div>

      <div className="d-lg-none">
        <Image src={guardianProfileImage} roundedCircle alt="user" />
      </div>
    </>
  );
};

export default UserProfile;

import { Link } from "react-router-dom";
import { APP_ROUTES } from "../../utils/Routes";

const Error404 = () => {
  return (
    <div className="d-flex flex-column justify-content-center align-items-center vh-100 bg-light">
      <h1>Page Not Found</h1>
      <Link
        to="#"
        onClick={() => {
          window.location.href = APP_ROUTES.HOME;
        }}
        className="btn btn-info"
      >
        Go Home
      </Link>
    </div>
  );
};
export default Error404;

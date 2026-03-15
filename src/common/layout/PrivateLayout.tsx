import { Navigate, Outlet } from "react-router-dom";
import { getLoginResponse } from "../../lib/Helpers";
import { APP_ROUTES } from "../../utils/Routes";
import IdleTimer from "../components/IdleTimer";
import MainHeader from "./header/MainHeader";

const PrivateLayout = () => {
  const isAuthenticated = !!getLoginResponse();

  if (!isAuthenticated) {
    // Redirect to login if not authenticated
    return <Navigate to={APP_ROUTES.AUTH.LOGIN} replace />;
  }

  return (
    <IdleTimer>
      <div className="private-layout">
        <MainHeader />
        <Outlet />
      </div>
    </IdleTimer>
  );
};
export default PrivateLayout;

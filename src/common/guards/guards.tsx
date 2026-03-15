// New file: guards.tsx (or wherever)
import { Navigate, Outlet } from "react-router-dom";
import { getLoginResponse } from "../../lib/Helpers";
import { APP_ROUTES } from "../../utils/Routes";

export function RequireAuth() {
  const isAuthenticated = !!getLoginResponse();

  if (!isAuthenticated) {
    return <Navigate to={APP_ROUTES.AUTH.LOGIN} replace />;
  }

  return <Outlet />;
}

export function RequireGuest() {
  const isAuthenticated = !!getLoginResponse();

  if (isAuthenticated) {
    return <Navigate to={APP_ROUTES.PRIVATE.DASHBOARD} replace />;
  }

  return <Outlet />;
}

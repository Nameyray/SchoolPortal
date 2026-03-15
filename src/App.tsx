import { lazy } from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Error404 from "./common/components/error-404";
import ErrorPage from "./common/components/ErrorPage";
import AuthLayout from "./common/layout/AuthLayout";
import PrivateLayout from "./common/layout/PrivateLayout";
import { AttendanceProvider } from "./contexts/AttendanceContext";
import { FeesProvider } from "./contexts/FeesContext";
import { PerformanceProvider } from "./contexts/PerformanceContext";
import { APP_ROUTES } from "./utils/Routes";

const Logout = lazy(() => import("./pages/auth/Logout"));
const LoginPage = lazy(() => import("./pages/auth/LoginPage"));
const RequestPasswordResetPage = lazy(
  () => import("./pages/auth/RequestPasswordResetPage"),
);
const NewPasswordPage = lazy(() => import("./pages/auth/NewPasswordPage"));
const Dashboard = lazy(() => import("./pages/private/dashboard/Dashboard"));
const FeesPage = lazy(() => import("./pages/private/fees/FeesPage"));
const PerformancePage = lazy(
  () => import("./pages/private/performance/PerformancePage"),
);
const AttendancePage = lazy(
  () => import("./pages/private/attendance/AttendancePage"),
);
const SinglePerformancePage = lazy(
  () => import("./pages/private/performance/SinglePerformancePage"),
);
const SingleAttendancePage = lazy(
  () => import("./pages/private/attendance/SingleAttendancePage"),
);
const SingleFeesPage = lazy(
  () => import("./pages/private/fees/SingleFeesPage"),
);
const FileValidation = lazy(() => import("./common/components/FileValidation"));

const router = createBrowserRouter([
  {
    errorElement: <ErrorPage />,
    path: APP_ROUTES.FILE_VALIDATION,
    element: <FileValidation />,
  },
  {
    path: APP_ROUTES.HOME,
    errorElement: <ErrorPage />,
    element: <AuthLayout />,
    children: [
      {
        index: true,
        element: <LoginPage />,
      },
      { path: APP_ROUTES.AUTH.LOGIN, element: <LoginPage /> },
      {
        path: APP_ROUTES.AUTH.RESET_PASSWORD_INIT,
        element: <RequestPasswordResetPage />,
      },
      {
        path: APP_ROUTES.AUTH.RESET_PASSWORD,
        element: <NewPasswordPage />,
      },
    ],
  },
  {
    path: APP_ROUTES.HOME,
    errorElement: <ErrorPage />,
    element: <PrivateLayout />,
    children: [
      {
        path: APP_ROUTES.PRIVATE.DASHBOARD,
        element: <Dashboard />,
      },
      {
        path: APP_ROUTES.PRIVATE.FEES,
        element: <FeesPage />,
      },
      {
        path: APP_ROUTES.PRIVATE.SINGLE_FEES,
        element: (
          <FeesProvider>
            <SingleFeesPage />
          </FeesProvider>
        ),
      },
      {
        path: APP_ROUTES.PRIVATE.PERFORMANCE,
        element: <PerformancePage />,
      },
      {
        path: APP_ROUTES.PRIVATE.SINGLE_PERFORMANCE,
        element: (
          <PerformanceProvider>
            <SinglePerformancePage />
          </PerformanceProvider>
        ),
      },
      {
        path: APP_ROUTES.PRIVATE.ATTENDANCE,
        element: <AttendancePage />,
      },
      {
        path: APP_ROUTES.PRIVATE.SINGLE_ATTENDANCE,
        element: (
          <AttendanceProvider>
            <SingleAttendancePage />
          </AttendanceProvider>
        ),
      },
    ],
  },
  {
    path: APP_ROUTES.AUTH.LOGOUT,
    errorElement: <ErrorPage />,
    element: <Logout />,
  },
  {
    path: "*",
    errorElement: <ErrorPage />,
    element: <Error404 />,
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;

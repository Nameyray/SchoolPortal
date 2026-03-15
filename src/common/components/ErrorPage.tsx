import { Button } from "react-bootstrap";
import { isRouteErrorResponse, useRouteError } from "react-router-dom";
import { APP_ROUTES } from "../../utils/Routes";

const ErrorPage = () => {
  const error = useRouteError();

  let title = "Unexpected Error";
  let message = "Something went wrong.";

  if (isRouteErrorResponse(error)) {
    title = `${error.status} – ${error.statusText}`;
    message =
      error.status === 500
        ? "Our servers encountered an error."
        : error.data?.message || message;
  }
  return (
    <div className="d-flex flex-column justify-content-center align-items-center vh-100 bg-light">
      <h1 className="text-danger">{title}</h1>
      <p className="text-muted">{message}</p>

      <Button
        variant="primary"
        onClick={() => {
          window.location.href = APP_ROUTES.AUTH.LOGOUT;
        }}
      >
        Go Home
      </Button>
    </div>
  );
};
export default ErrorPage;

/* eslint-disable @typescript-eslint/no-explicit-any */
import { faShieldHalved } from "@fortawesome/free-solid-svg-icons";
import clsx from "clsx";
import { Field, FormikProvider, useFormik } from "formik";
import { Fragment, useState } from "react";
import { Col } from "react-bootstrap";
import { Link, NavLink, useNavigate, useParams } from "react-router-dom";
import * as Yup from "yup";
import PasswordInput from "../../../common/components/PasswordInput";
import PasswordValidationRules from "../../../common/components/PasswordValidationRules";
import SpinnerNew from "../../../common/components/SpinnerNew";
import { ApiClient } from "../../../lib/ApiClient";
import {
  extractErrorMessage,
  parseFormDatav4,
  PasswordYupRules,
} from "../../../lib/Helpers";
import LocalStorageUtil from "../../../lib/LocalStorageUtil";
import { LOCAL_STORAGE_SESSION_KEY, LoginResponse } from "../../../model/Model";
import { API_ROUTES, APP_ROUTES } from "../../../utils/Routes";

const apiClient = new ApiClient();

const formSchema = Yup.object().shape({
  newPassword: PasswordYupRules.required("New password is required"),
  confirmPassword: Yup.string()
    .oneOf([Yup.ref("newPassword")], "Passwords must match")
    .required("Password confirmation is required"),
});

const NewPasswordPageForm = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const [submitResponse, setSubmitResponse] = useState<{
    show: boolean;
    status: boolean;
    message?: string;
  }>({ show: false, status: false, message: undefined });

  const formik = useFormik({
    initialValues: {
      newPassword: "",
      confirmPassword: "",
    },
    validationSchema: formSchema,
    onSubmit: async (values, { setSubmitting }) => {
      setSubmitting(true);

      try {
        const payload = parseFormDatav4(values);

        const loginRes = await apiClient.post<LoginResponse, any>({
          url: API_ROUTES.AUTH.RESET_PASSWORD,
          data: { passwordResetCode: id, newPassword: payload.newPassword },
        });

        LocalStorageUtil.setItem(LOCAL_STORAGE_SESSION_KEY, loginRes);
        navigate(APP_ROUTES.PRIVATE.DASHBOARD);
      } catch (err) {
        setSubmitResponse({
          show: true,
          status: false,
          message: extractErrorMessage(err) || "Error occurred",
        });
      } finally {
        setSubmitting(false);
      }
    },
  });

  return (
    <Fragment>
      <FormikProvider value={formik}>
        <form
          className="form w-100 auth-form"
          onSubmit={formik.handleSubmit}
          noValidate
        >
          {submitResponse.show &&
            submitResponse.message &&
            submitResponse.message?.trim().length > 0 && (
              <div
                className={`fs-14 fw-400 alert alert-${
                  submitResponse.status ? "tunza-success" : "danger"
                } alert-dismissible fade show`}
                role="alert"
              >
                <div className="alert-text font-weight-bold">
                  {submitResponse.message?.trim()}
                  <p className="m-0">
                    <Link to={APP_ROUTES.AUTH.RESET_PASSWORD_INIT}>
                      Request new reset link
                    </Link>
                  </p>
                </div>
                <button
                  type="button"
                  className="btn-close"
                  data-bs-dismiss="alert"
                  aria-label="Close"
                  onClick={() =>
                    setSubmitResponse({
                      ...submitResponse,
                      show: false,
                    })
                  }
                ></button>
              </div>
            )}

          <div className="col-md-12 mt-1">
            <PasswordValidationRules password={formik.values.newPassword} />
          </div>

          <div className="col-md-12 mt-3">
            <div className="form-group">
              <Field
                name="newPassword"
                component={PasswordInput}
                label="New Password"
                className={clsx(
                  "form-control bg-transparent no-bg-image",
                  {
                    "is-invalid":
                      formik.touched.newPassword && formik.errors.newPassword,
                  },
                  {
                    "is-valid":
                      formik.touched.newPassword && !formik.errors.newPassword,
                  }
                )}
                prefixIconColorClassName="text-primary"
              />
            </div>
          </div>
          <Col md={12} className="mt-3">
            <div className="form-group">
              <Field
                name="confirmPassword"
                component={PasswordInput}
                label="Confirm Password"
                className={clsx(
                  "form-control bg-transparent no-bg-image",
                  {
                    "is-invalid":
                      formik.touched.confirmPassword &&
                      formik.errors.confirmPassword,
                  },
                  {
                    "is-valid":
                      formik.touched.confirmPassword &&
                      !formik.errors.confirmPassword,
                  }
                )}
                required={true}
                prefixIcon={faShieldHalved}
                prefixIconColorClassName="text-warning"
              />
              {formik.touched.confirmPassword &&
                formik.errors.confirmPassword && (
                  <div className="fv-plugins-message-container text-danger float-start">
                    <span role="alert">{formik.errors.confirmPassword}</span>
                  </div>
                )}
            </div>
          </Col>
          <div className="col-md-12 mt-3">
            <button
              type="submit"
              className="btn btn-sm btn-primary mb-3 w-100"
              disabled={formik.isSubmitting || !formik.isValid}
            >
              {!formik.isSubmitting && (
                <span className="indicator-label">Save password</span>
              )}
              {formik.isSubmitting && <SpinnerNew thinner={true} />}
            </button>
          </div>
        </form>
      </FormikProvider>
      <p className="mb-2 text-muted float-end">
        <NavLink to={APP_ROUTES.AUTH.LOGIN} className="fw-bold text-success">
          Login
        </NavLink>
      </p>
    </Fragment>
  );
};
export default NewPasswordPageForm;

import { faEye, faEyeSlash, faLock } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { ErrorMessage, FormikProvider, useFormik } from "formik";
import { Fragment, useState } from "react";
import { Button, Form, InputGroup } from "react-bootstrap";
import PhoneInput, {
  Country,
  parsePhoneNumber,
} from "react-phone-number-input";
import "react-phone-number-input/style.css";
import { NavLink, useNavigate } from "react-router-dom";
import * as Yup from "yup";
import SpinnerNew from "../../../common/components/SpinnerNew";
import { ApiClient } from "../../../lib/ApiClient";
import { extractErrorMessage } from "../../../lib/Helpers";
import LocalStorageUtil from "../../../lib/LocalStorageUtil";
import {
  DEFAULT_COUNTRY_CODE,
  GuardianLoginFormPayload,
  LOCAL_STORAGE_SESSION_KEY,
  LoginResponse,
} from "../../../model/Model";
import { API_ROUTES, APP_ROUTES } from "../../../utils/Routes";
const apiClient = new ApiClient();

const formSchema = Yup.object().shape({
  msisdn: Yup.string().trim().required().label("Phone Number"),
  countryCode: Yup.string().trim().required().label("Country Code"),
  password: Yup.string().trim().required().label("Password"),
});

const LoginForm = () => {
  const navigate = useNavigate();
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [maskPassword, setMaskPassword] = useState(true);

  const formik = useFormik<GuardianLoginFormPayload>({
    initialValues: {
      msisdn: "",
      countryCode: DEFAULT_COUNTRY_CODE,
      password: "",
    },
    validationSchema: formSchema,
    validateOnChange: false,
    validateOnBlur: true,
    onSubmit: async (values, { setSubmitting }) => {
      setSubmitting(true);

      try {
        const loginRes = await apiClient.post<
          LoginResponse,
          GuardianLoginFormPayload
        >({
          url: API_ROUTES.AUTH.LOGIN,
          data: values,
        });

        LocalStorageUtil.setItem(LOCAL_STORAGE_SESSION_KEY, loginRes);
        navigate(APP_ROUTES.PRIVATE.DASHBOARD);
      } catch (err) {
        setErrorMessage(extractErrorMessage(err));
      } finally {
        setSubmitting(false);
      }
    },
  });

  return (
    <Fragment>
      {errorMessage != null && (
        <div className="alert alert-danger border-0 border-radius-0">
          {errorMessage}
        </div>
      )}
      <FormikProvider value={formik}>
        <form
          className="form w-100 auth-form"
          onSubmit={formik.handleSubmit}
          noValidate
        >
          <div className="form-group mt-3">
            <label>
              Phone Number<sup className="text-danger">*</sup>
            </label>
            <div className="phone-input-group">
              <PhoneInput
                placeholder="Enter your phone number"
                defaultCountry={formik.values.countryCode as Country}
                value={formik.values.msisdn}
                onChange={(value) => {
                  if (!value) {
                    formik.setFieldValue("msisdn", "", false);
                    return;
                  }

                  const parsed = parsePhoneNumber(value);

                  formik.setFieldValue("msisdn", value, false);
                  formik.setFieldValue(
                    "countryCode",
                    parsed?.country ?? DEFAULT_COUNTRY_CODE,
                    false
                  );
                }}
              />
            </div>
            <div className="mt-1 fv-plugins-message-container text-danger">
              <ErrorMessage name="msisdn" />
            </div>
          </div>
          <div className="form-group mt-3">
            <label>
              Password<sup className="text-danger">*</sup>
            </label>
            <InputGroup className="mb-1">
              <InputGroup.Text>
                <FontAwesomeIcon icon={faLock} className="text-muted" />
              </InputGroup.Text>
              <Form.Control
                type={maskPassword ? "password" : "text"}
                placeholder="Password"
                {...formik.getFieldProps("password")}
                className="form-control bg-transparent"
              />
              <InputGroup.Text
                className="cursor-pointer"
                onClick={() => setMaskPassword(!maskPassword)}
              >
                <FontAwesomeIcon
                  icon={maskPassword ? faEyeSlash : faEye}
                  className="text-muted"
                />
              </InputGroup.Text>
            </InputGroup>
            <div className="mt-1 fv-plugins-message-container text-danger">
              <ErrorMessage name="password" />
            </div>
          </div>
          <p className="mb-2 text-muted float-end">
            <NavLink
              to={APP_ROUTES.AUTH.RESET_PASSWORD_INIT}
              className="fw-bold text-success"
            >
              Forgot password
            </NavLink>
          </p>
          <Button
            className="btn btn-block btn-primary w-100 mb-4"
            type="submit"
            disabled={formik.isSubmitting || !formik.isValid}
          >
            {!formik.isSubmitting && "Sign In"}
            {formik.isSubmitting && <SpinnerNew thinner={true} />}
          </Button>
        </form>
      </FormikProvider>
    </Fragment>
  );
};
export default LoginForm;

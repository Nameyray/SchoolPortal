import { ErrorMessage, FormikProvider, useFormik } from "formik";
import { Fragment, useState } from "react";
import { Button } from "react-bootstrap";
import PhoneInput, {
  Country,
  parsePhoneNumber,
} from "react-phone-number-input";
import "react-phone-number-input/style.css";
import { NavLink } from "react-router-dom";
import * as Yup from "yup";
import SpinnerNew from "../../../common/components/SpinnerNew";
import { ApiClient } from "../../../lib/ApiClient";
import { extractErrorMessage } from "../../../lib/Helpers";
import {
  DEFAULT_COUNTRY_CODE,
  GuardianPasswordResetFormPayload,
} from "../../../model/Model";
import { API_ROUTES, APP_ROUTES } from "../../../utils/Routes";
const apiClient = new ApiClient();

const formSchema = Yup.object().shape({
  msisdn: Yup.string().trim().required().label("Phone Number"),
  countryCode: Yup.string().trim().required().label("Country Code"),
});

const RequestPasswordResetForm = () => {
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const formik = useFormik<GuardianPasswordResetFormPayload>({
    initialValues: {
      msisdn: "",
      countryCode: DEFAULT_COUNTRY_CODE,
    },
    validationSchema: formSchema,
    validateOnChange: false,
    validateOnBlur: true,
    onSubmit: async (values, { setSubmitting, resetForm }) => {
      setSubmitting(true);

      try {
        await apiClient.post<void, GuardianPasswordResetFormPayload>({
          url: API_ROUTES.AUTH.INIT_PASSWORD_RESET,
          data: values,
        });

        resetForm();

        setSuccessMessage("Check your inbox for the password reset link");
        setErrorMessage(null);
      } catch (err) {
        setErrorMessage(extractErrorMessage(err));
        setSuccessMessage(null);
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
      {successMessage != null && (
        <div className="alert alert-success border-0 border-radius-0">
          {successMessage}
        </div>
      )}
      <FormikProvider value={formik}>
        <form
          className="form w-100 auth-form"
          onSubmit={formik.handleSubmit}
          noValidate
        >
          <div className="form-group mb-2">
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

          <Button
            className="btn btn-block btn-primary w-100 mb-4"
            type="submit"
            disabled={formik.isSubmitting || !formik.isValid}
          >
            {!formik.isSubmitting && "Next"}
            {formik.isSubmitting && <SpinnerNew thinner={true} />}
          </Button>
        </form>
        <p className="mb-2 text-muted float-end">
          <NavLink to={APP_ROUTES.AUTH.LOGIN} className="fw-bold text-success">
            Login
          </NavLink>
        </p>
      </FormikProvider>
    </Fragment>
  );
};
export default RequestPasswordResetForm;

import {
  faCircleCheck,
  faCircleXmark,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { PasswordSpecialChars } from "../../model/Model";

interface PasswordValidationProps {
  password: string;
}

const PasswordValidationRules: React.FC<PasswordValidationProps> = ({
  password,
}) => {
  const hasMinLength = password.length >= 8;
  const hasUpperCase = /[A-Z]/.test(password);
  const hasLowerCase = /[a-z]/.test(password);
  const hasNumber = /\d/.test(password);
  const hasSpecialChar = PasswordSpecialChars.test(password);
  return (
    <div className="password-validation-rules mt-3">
      <ul className="list-unstyled">
        <li className={hasMinLength ? "text-success" : "text-danger"}>
          <FontAwesomeIcon
            icon={hasMinLength ? faCircleCheck : faCircleXmark}
            className="me-1"
          />
          At least 8 characters
        </li>
        <li className={hasUpperCase ? "text-success" : "text-danger"}>
          <FontAwesomeIcon
            icon={hasUpperCase ? faCircleCheck : faCircleXmark}
            className="me-1"
          />
          One uppercase letter
        </li>
        <li className={hasLowerCase ? "text-success" : "text-danger"}>
          <FontAwesomeIcon
            icon={hasLowerCase ? faCircleCheck : faCircleXmark}
            className="me-1"
          />
          One lowercase letter
        </li>
        <li className={hasNumber ? "text-success" : "text-danger"}>
          <FontAwesomeIcon
            icon={hasNumber ? faCircleCheck : faCircleXmark}
            className="me-1"
          />
          One number
        </li>
        <li className={hasSpecialChar ? "text-success" : "text-danger"}>
          <FontAwesomeIcon
            icon={hasSpecialChar ? faCircleCheck : faCircleXmark}
            className="me-1"
          />
          One special character (@$!%*?&#)
        </li>
      </ul>
    </div>
  );
};

export default PasswordValidationRules;

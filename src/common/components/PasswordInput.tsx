/* eslint-disable @typescript-eslint/no-explicit-any */
import {
  faEye,
  faEyeSlash,
  faLock,
  IconDefinition,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Fragment, useState } from "react";
import { InputGroup } from "react-bootstrap";

interface PasswordInputProps {
  field: any;
  form: any;
  label: string;
  className?: string;
  required?: boolean;
  prefixIcon?: IconDefinition;
  prefixIconColorClassName?: string;
}

const PasswordInput: React.FC<PasswordInputProps> = ({
  field,
  label,
  className,
  required = false,
  prefixIcon,
  prefixIconColorClassName,
}) => {
  const [showPassword, setShowPassword] = useState(false);
  return (
    <Fragment>
      <label>
        {label}
        {required && <sup className="text-danger">*</sup>}
      </label>
      <InputGroup className="mb-1">
        <InputGroup.Text>
          <FontAwesomeIcon
            icon={prefixIcon || faLock}
            className={prefixIconColorClassName || "text-muted"}
          />
        </InputGroup.Text>
        <input
          {...field}
          className={className}
          type={showPassword ? "text" : "password"}
          autoComplete="off"
        />
        <InputGroup.Text
          className="cursor-pointer"
          onClick={() => setShowPassword(!showPassword)}
        >
          <FontAwesomeIcon
            icon={showPassword ? faEye : faEyeSlash}
            className="text-muted"
          />
        </InputGroup.Text>
      </InputGroup>
    </Fragment>
  );
};

export default PasswordInput;

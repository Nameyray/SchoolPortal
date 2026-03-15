/* eslint-disable @typescript-eslint/no-explicit-any */
import { AxiosError } from "axios";
import moment from "moment-timezone";
import { StylesConfig } from "react-select";
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";
import * as Yup from "yup";
import {
  ApiResponse,
  ClassAssignment,
  DEFAULT_DATE_FORMAT,
  DEFAULT_SYSTEM_WIDE_LOCALE,
  FAILED_LOGIN_REQUIRED,
  INVALID_REFRESH_TOKEN,
  LOCAL_STORAGE_SESSION_KEY,
  LoginResponse,
  SchoolTermMin,
  Student,
} from "../model/Model";
import { APP_ROUTES } from "../utils/Routes";
import LocalStorageUtil from "./LocalStorageUtil";

const apiEnv: string = import.meta.env.VITE_API_ENV;
const apiUrlDev: string = import.meta.env.VITE_API_URL_DEV;
const apiUrlProd: string = import.meta.env.VITE_API_URL_PROD;
export const appName: string = import.meta.env.VITE_APP_NAME;

export const genericSwal = withReactContent(Swal);

export const PasswordYupRules = Yup.string()
  .min(8, "Password must be at least 8 characters")
  .matches(/[a-z]/, "Password must contain at least one lowercase letter")
  .matches(/[A-Z]/, "Password must contain at least one uppercase letter")
  .matches(/\d/, "Password must contain at least one number")
  .matches(
    /[@($!{%*)?&}#]/,
    "Password must contain at least one symbol from @($!{%*)?&}#",
  );

export const customSelectStyles: StylesConfig = {
  control: (provided, state) => ({
    ...provided,
    borderRadius: "12px", // Rounded corners
    borderColor: state.isFocused ? "#2595BD" : provided.borderColor, // Border color on focus
    boxShadow: state.isFocused ? "0 0 0 1px #2595BD" : provided.boxShadow, // Optional: subtle focus outline
    "&:hover": {
      borderColor: "#2595BD", // Border color on hover
    },
  }),
  menu: (provided) => ({
    ...provided,
    // backgroundColor: "#2595BD", // Background color for the dropdown
  }),
  menuPortal: (base) => ({
    ...base,
    zIndex: 9999,
  }),
  option: (provided, state) => ({
    ...provided,
    backgroundColor: state.isFocused ? "#1F7DA3" : "#ffffff", // Lighter shade on hover
    color: state.isFocused ? "#ffffff" : "#000000", // Text color
    ":active": {
      backgroundColor: "#1B6A8A", // Darker shade when active
    },
  }),
  multiValue: (provided) => ({
    ...provided,
    backgroundColor: "#2595BD",
  }),
  multiValueLabel: (provided) => ({
    ...provided,
    color: "white",
  }),
  multiValueRemove: (provided) => ({
    ...provided,
    color: "white",
    ":hover": {
      backgroundColor: "#2595BD",
      color: "white",
    },
  }),
};

export const getLoginResponse = () =>
  LocalStorageUtil.getItem<LoginResponse>(LOCAL_STORAGE_SESSION_KEY);

export const getApiUrl = (): string => {
  if (apiEnv && apiEnv.toLowerCase() === "development") {
    return apiUrlDev;
  }
  return apiUrlProd;
};

export const extractErrorMessage = (err: any): string | null => {
  if (err instanceof AxiosError) {
    const status = err.response?.status;
    const apiResponse = err.response?.data as ApiResponse<null>;
    if (
      status === 401 &&
      apiResponse.message &&
      (apiResponse.message === FAILED_LOGIN_REQUIRED ||
        apiResponse.message === INVALID_REFRESH_TOKEN)
    ) {
      window.location.href = APP_ROUTES.AUTH.LOGOUT;
      return null;
    } else if (apiResponse.message) {
      return apiResponse.message;
    } else if (status === 401) {
      return "Failed trying signing in again!";
    } else if (status === 403) {
      return "Not allowed to perform this action";
    }
    return "An error occurred";
  }
  return null;
};

export const parseFormDatav4 = (
  data: Record<string, any>,
  dateFormat?: string,
): any => {
  const isFile = (v: any) => typeof File !== "undefined" && v instanceof File;

  const isDate = (v: any) => v instanceof Date;

  const isSelectObject = (v: any) =>
    v && typeof v === "object" && "value" in v && "label" in v;

  const isNumericString = (s: string) =>
    typeof s === "string" && /^-?\d+(\.\d+)?$/.test(s.trim());

  const isIntegerString = (s: string) =>
    typeof s === "string" && /^-?\d+$/.test(s.trim());

  const transform = (input: any): any => {
    // preserve files
    if (isFile(input)) return input;

    // arrays
    if (Array.isArray(input)) {
      const arr = input
        .map(transform)
        .filter((item) => item !== undefined && item !== null);
      return arr.length ? arr : undefined;
    }

    // Date objects
    if (isDate(input)) {
      return dateFormat
        ? moment(input).format(dateFormat)
        : input.toISOString();
    }

    // select-like objects { value, label }
    if (isSelectObject(input)) {
      const val = input.value;
      if (val === null || typeof val === "undefined") return undefined;
      // coerce the underlying value too
      if (typeof val === "string") {
        const trimmed = val.trim();
        if (trimmed === "") return undefined;
        if (isIntegerString(trimmed)) return parseInt(trimmed, 10);
        if (isNumericString(trimmed)) return parseFloat(trimmed);
        if (/^(true|false)$/i.test(trimmed))
          return trimmed.toLowerCase() === "true";
        return trimmed;
      }
      // if it's already number/boolean/date/object -> transform further
      return transform(val);
    }

    // plain objects
    if (input && typeof input === "object") {
      const entries = Object.entries(input)
        .map(([k, v]) => [k, transform(v)] as const)
        .filter(([, v]) => v !== undefined && v !== null);

      if (!entries.length) return undefined;

      return Object.fromEntries(entries);
    }

    // primitives
    if (typeof input === "string") {
      const trimmed = input.trim();
      if (trimmed === "") return undefined;
      if (isIntegerString(trimmed)) return parseInt(trimmed, 10);
      if (isNumericString(trimmed)) return parseFloat(trimmed);
      if (/^(true|false)$/i.test(trimmed))
        return trimmed.toLowerCase() === "true";
      return trimmed;
    }

    if (typeof input === "number" || typeof input === "boolean") {
      return input;
    }

    // null/undefined -> undefined (removed)
    return undefined;
  };

  return transform(data);
};

export const studentFullNames = (student: Student) => {
  return `${toTitleCase(student.firstName)} ${toTitleCase(student.lastName)}`;
};

export const toTitleCase = (str: string): string => {
  if (!str) {
    return str;
  }
  return str
    .toLowerCase()
    .replace(/\b([a-z])/g, (match) => match.toUpperCase());
};

export const capitalize = (str: string) => {
  return str.charAt(0).toUpperCase() + str.slice(1);
};

export const dateStringToFormattedDate = (date: string, dateFormat: string) => {
  return moment(date).format(dateFormat).toString();
};

export const studentSchoolClassLabel = (assignment: ClassAssignment) => {
  return (
    assignment.schoolClass.name + ` (${assignment.schoolClassStream.name})`
  );
};

export const studentInitials = (student: Student) =>
  student.firstName.trim().charAt(0) + student.lastName.trim().charAt(0);

// export const initialFromString = (name: string) => {
//   const nameParts = name.split(" ");
//   let nameInitial = "";
//   for (const namePart of nameParts) {
//     if (namePart.trim().length > 0) {
//       nameInitial += namePart.charAt(0);
//     }
//   }
//   return nameInitial;
// };

export const initialFromString = (name: string) => {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
};

export const schoolTermAsSelect = (schoolTerm: SchoolTermMin) => {
  return {
    value: schoolTerm.id,
    // label: schoolTermLabel(schoolTerm),
    label: toTitleCase(schoolTerm.title),
  };
};

export const schoolTermLabel = (schoolTerm: SchoolTermMin) => {
  return `${capitalize(schoolTerm.title)} (${dateStringToFormattedDate(
    schoolTerm.startDate,
    DEFAULT_DATE_FORMAT,
  )} 🡒 ${dateStringToFormattedDate(schoolTerm.endDate, DEFAULT_DATE_FORMAT)})`;
};

export const formatNumber = (
  number: number,
  minimumFractionDigits?: number,
  maximumFractionDigits?: number,
) => {
  return new Intl.NumberFormat(DEFAULT_SYSTEM_WIDE_LOCALE, {
    minimumFractionDigits:
      typeof minimumFractionDigits !== "undefined" ? minimumFractionDigits : 2,
    maximumFractionDigits:
      typeof maximumFractionDigits !== "undefined" ? maximumFractionDigits : 2,
    useGrouping: true,
  }).format(number);
};

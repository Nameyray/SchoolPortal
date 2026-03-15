export const APP_ROUTES = {
  HOME: "/",
  AUTH: {
    LOGOUT: "/auth/logout",
    LOGIN: "/auth/login",
    RESET_PASSWORD_INIT: "/auth/reset-init",
    RESET_PASSWORD: "/auth/reset-password/:id",
  },
  PRIVATE: {
    DASHBOARD: "/dashboard",
    FEES: "/fees",
    SINGLE_FEES: "/fees/:admissionNumber",
    PERFORMANCE: "/performance",
    SINGLE_PERFORMANCE: "/performance/:admissionNumber",
    ATTENDANCE: "/attendance",
    SINGLE_ATTENDANCE: "/attendance/:admissionNumber",
  },
  FILE_VALIDATION: "/file/validate/:fileId",
};

export const API_ROUTES = {
  AUTH: {
    LOGIN: "guardian-auth/login",
    INIT_PASSWORD_RESET: "guardian-auth/init-password-reset",
    RESET_PASSWORD: "guardian-auth/reset-password",
    REFRESH_TOKEN: "guardian-auth/refresh",
  },
  VIEW_FILE: "file/view",
  FILE_VALIDATION: "file/validate",
  GUARDIAN: {
    SETTINGS: "guardians/settings",
    REPORT: "guardians/report",
    ACADEMIC_YEAR: "guardians/academic-years/:admissionNumber",
    STUDENTS: "guardians/students",
    STUDENT: "guardians/students/:admissionNumber",
    STUDENT_RANK_SUMMARIES: "guardians/student/rankings",
    STUDENT_RANKS:
      "guardians/student/ranking/:admissionNumber/:academicYearId/:schoolTermId",
    STUDENT_RANK_REPORT_FORM:
      "guardians/student/ranking/report/:admissionNumber/:academicYearId/:schoolTermId",
    ATTENDANCE_SUMMARIES: "guardians/student/attendances",
    STUDENT_ATTENDANCES:
      "guardians/student/attendance/:admissionNumber/:academicYearId",
    STUDENT_FEES:
      "guardians/student/fees/:admissionNumber/:academicYearId/:schoolTermId",
    FEE_TERMLY_INVOICE:
      "guardians/student/fees/invoice/:admissionNumber/:academicYearId/:schoolTermId",
  },
};

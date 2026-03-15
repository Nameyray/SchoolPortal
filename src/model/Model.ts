import { IconDefinition } from "@fortawesome/fontawesome-svg-core";
import {
  faAward,
  faBookOpen,
  faCaretDown,
  faCaretUp,
  faDoorOpen,
  faFileContract,
  faMinus,
  faPenNib,
  faStar,
  faVial,
} from "@fortawesome/free-solid-svg-icons";
import type { AxiosRequestConfig } from "axios";
import type { AllRights, Role } from "./Rights";

export const LOCAL_STORAGE_SESSION_KEY =
  "royal_porter_school_portal_access_token";
export const FAILED_LOGIN_REQUIRED = "FAILED_LOGIN_REQUIRED";
export const INVALID_REFRESH_TOKEN = "INVALID_REFRESH_TOKEN";
export const DEFAULT_COUNTRY_CODE = "KE";
export const PasswordSpecialChars = /[@#$%^&+=]/;
export const TOASTIFY_AUTO_CLOSE_TIMEOUT = 3000;
export const DEFAULT_DATE_FORMAT = "DD-MM-YYYY";
export const HUMAN_DEFAULT_DATE_FORMAT = "DD/MM/YYYY";
export const GENERIC_HUMAN_READABLE_DATE = "Do MMMM, YYYY";
export const GENERIC_HUMAN_READABLE_DATE_REV = "MMM Do, YYYY";
export const DEFAULT_SYSTEM_WIDE_LOCALE = "en-US";
export const SIDE_MENU_PARENT_CLASS_NAMES = "ps-4 pt-3 pt-lg-5 pb-3 pb-lg-0";
export const ACADEMIC_YEAR_ID_QUERY_PARAM_NAME = "ayid";
export const SCHOOL_TERM_ID_QUERY_PARAM_NAME = "stid";

export interface RequestCustomConfig extends AxiosRequestConfig {
  isLogin?: boolean;
  noAuthRequired?: boolean;
}

export const NONE_SELECT_ITEM: SystemWideSelectString = {
  value: "",
  label: "None",
};

export enum FileMimeType {
  PDF = "application/pdf",
  ZIPPED = "application/zip",
}

export type ApiResponse<T> = {
  message: string;
  data: T;
};

export type ListApiResponse<T> = {
  totalCount: number;
  list: T;
};

export type MoneyListResponse<T> = {
  sum: number;
  list: ListApiResponse<T>;
};

export enum AuthPage {
  LOGIN = "LOGIN",
  RESET_PASSWORD_REQUEST = "RESET_PASSWORD_REQUEST",
  RESET_PASSWORD = "RESET_PASSWORD",
}

export type GuardianLoginFormPayload = {
  msisdn: string;
  countryCode: string;
  password: string;
};

export type GuardianPasswordResetFormPayload = {
  msisdn: string;
  countryCode: string;
};

export type LoginResponse = {
  accessToken: string;
  id: string;
  role: Role;
  firstName: string;
  otherNames: string;
  rightGroups?: {
    id: string;
    name: string;
    rights: AllRights;
  }[];
  refresh_token: string;
};

export type IdNameObject = {
  id: string;
  name: string;
};

export interface SchoolTerm {
  id: string;
  title: string;
  startDate: string;
  endDate: string;
  academicYear: IdNameObject;
}

export type StudentSchoolTerm = Omit<SchoolTerm, "academicYear"> & {
  studentGroups: IdNameObject[] | null;
};

export interface ClassAssignment {
  id: string;
  academicYear: IdNameObject;
  schoolClass: IdNameObject;
  schoolClassStream: IdNameObject;
  schoolTerms?: StudentSchoolTerm[] | null;
  current: boolean;
}

export interface TransportRoute {
  id: string;
  routeName: string;
  fee: number;
}

export interface FileMin {
  fileId: string;
  fileName: string;
  fileType: string;
  fileSize: number;
}

export enum StudentStatus {
  ACTIVE = "ACTIVE",
  IN_ACTIVE = "IN_ACTIVE",
}

export const studentStatusLabel: Record<StudentStatus, string> = {
  [StudentStatus.ACTIVE]: "Active",
  [StudentStatus.IN_ACTIVE]: "Inactive",
};

export interface Student {
  status?: StudentStatus | null;
  admissionNumber: number;
  firstName: string;
  lastName: string;
  birthDate: string;
  admissionDate: string;
  gender: IdNameObject;
  classAssignments?: ClassAssignment[];
  studentImage?: FileMin | null;
  graduated: boolean;
  graduationDate?: string;
  route?: TransportRoute;
  totalFees: number | null;
  paidFees: number | null;
  pendingFees: number | null;
}

export enum ViewType {
  FEES = "FEES",
  PERFORMANCE = "PERFORMANCE",
  ATTENDANCE = "ATTENDANCE",
}
export const ViewTypeButtonTitle: Record<ViewType, string> = {
  [ViewType.FEES]: "View",
  [ViewType.PERFORMANCE]: "View",
  [ViewType.ATTENDANCE]: "View",
};

export interface SchoolTerm {
  id: string;
  title: string;
  startDate: string;
  endDate: string;
  academicYear: IdNameObject;
}

export type SchoolTermMin = Omit<SchoolTerm, "academicYear">;

export interface AcademicYearOptionPayload {
  description: string;
  value: boolean;
}

export interface AcademicYearOption {
  copy: Record<string, AcademicYearOptionPayload>;
}

export interface AcademicYear {
  id: string;
  current: boolean;
  title: string;
  startDate: string;
  endDate: string;
  options: AcademicYearOption;
  schoolTerms?: SchoolTermMin[] | null;
}

export type SystemWideSelectString = {
  label: string;
  value: string;
};

export interface SystemWideSelectStringWithExtras<T> {
  label: string;
  value: string;
  extras: T;
}

export interface GenericFilter {
  academicYear: SystemWideSelectStringWithExtras<AcademicYear> | null;
  schoolTerm: SystemWideSelectString | null;
}

export type IdNameObjectWithVariantName = {
  id: string;
  name?: string | null;
};

export interface StudentClassAssignmentMinResponse {
  admissionNumber: number;
  fullNames: string;
}

export interface GradingRuleBandMin {
  grade: string;
  remark: string;
}

export interface ExamStudentRankingComputation {
  total: number;
  average: number;
  grading: GradingRuleBandMin;
}

export interface ExamRankingSubject {
  subject: IdNameObject;
  marks: number;
  maxScore: number;
  grading: GradingRuleBandMin;
}

export interface ExamStudentRanking {
  examSchedule: IdNameObjectWithVariantName;
  examType: IdNameObject;
  academicYear: IdNameObject;
  schoolTerm: IdNameObject;
  schoolClass: IdNameObject;
  schoolClassStream: IdNameObject;
  student: StudentClassAssignmentMinResponse;
  ranking: ExamStudentRankingComputation;
  subjects: ExamRankingSubject[];
}

export interface StudentPosition {
  position: number;
  totalStudents: number;
}

export enum RankStatus {
  INITIAL = "INITIAL",
  IMPROVED = "IMPROVED",
  DECLINED = "DECLINED",
  NO_CHANGE = "NO_CHANGE",
}

export const RankColorMap: Record<RankStatus, string> = {
  [RankStatus.IMPROVED]: "success",
  [RankStatus.DECLINED]: "danger",
  [RankStatus.NO_CHANGE]: "muted",
  [RankStatus.INITIAL]: "primary", // Distinct color for the first-ever record
};

// Mapping for FontAwesome Icons
export const RankIconMap: Record<RankStatus, IconDefinition> = {
  [RankStatus.IMPROVED]: faCaretUp,
  [RankStatus.DECLINED]: faCaretDown,
  [RankStatus.NO_CHANGE]: faMinus,
  [RankStatus.INITIAL]: faStar, // A star signifies the baseline/start
};

// Optional: Label Mapping for the UI text
export const RankLabelMap: Record<RankStatus, string> = {
  [RankStatus.IMPROVED]: "Improved",
  [RankStatus.DECLINED]: "Declined",
  [RankStatus.NO_CHANGE]: "No Change",
  [RankStatus.INITIAL]: "First Exam",
};

export const ExamIconMap = [
  faBookOpen,
  faDoorOpen,
  faVial,
  faFileContract,
  faPenNib,
  faAward,
];

export const NodeColor = ["success", "warning", "info", "danger", "primary"];

export const NodeColorRev = ["primary", "danger", "success", "warning", "info"];

export interface StudentRank {
  status: RankStatus;
  position: StudentPosition;
  rank: ExamStudentRanking;
}

export enum AttendanceStatus {
  PRESENT = "PRESENT",
  HALF_DAY = "HALF_DAY",
  ABSENT = "ABSENT",
  LATE = "LATE",
  EXCUSED = "EXCUSED",
}

export const AttendanceStatusTitle: Record<AttendanceStatus, string> = {
  [AttendanceStatus.PRESENT]: "Present",
  [AttendanceStatus.HALF_DAY]: "Half Day",
  [AttendanceStatus.ABSENT]: "Absent",
  [AttendanceStatus.LATE]: "Late",
  [AttendanceStatus.EXCUSED]: "Excused",
};

export const AttendanceStatusLabelCssClassName: Record<
  AttendanceStatus,
  string
> = {
  [AttendanceStatus.PRESENT]: "bg-present",
  [AttendanceStatus.HALF_DAY]: "bg-half-day",
  [AttendanceStatus.ABSENT]: "bg-absent",
  [AttendanceStatus.LATE]: "bg-late",
  [AttendanceStatus.EXCUSED]: "bg-excused",
};
export const AttendanceStatusLabelCssClassNameDarker: Record<
  AttendanceStatus,
  string
> = {
  [AttendanceStatus.PRESENT]: "bg-present-darker",
  [AttendanceStatus.HALF_DAY]: "bg-half-day-darker",
  [AttendanceStatus.ABSENT]: "bg-absent-darker",
  [AttendanceStatus.LATE]: "bg-late-darker",
  [AttendanceStatus.EXCUSED]: "bg-excused-darker",
};

export interface DailyAttendanceReport {
  dayOfMonth: number;
  status: AttendanceStatus;
}

export interface MonthlyAttendanceReport {
  month: string;
  year: string;
  totalRecords: number;
  presentCount: number;
  absentCount: number;
  presentPercentage: number;
  schoolClassName: string;
  attendances: DailyAttendanceReport[];
}

export interface AttendanceReport {
  months: MonthlyAttendanceReport[];
}

export interface AttendanceFilter {
  academicYear: SystemWideSelectStringWithExtras<AcademicYear> | null;
}

export enum DiscountType {
  PERCENTAGE = "PERCENTAGE",
  FIXED = "FIXED",
}

export enum FeeBreakDownType {
  TERM_FEE_STRUCTURE = "TERM_FEE_STRUCTURE",
  FEE_OVERRIDE = "FEE_OVERRIDE",
  FEE_GROUP = "FEE_GROUP",
  CUSTOM_FEE = "CUSTOM_FEE",
  TRANSPORT_FEE = "TRANSPORT_FEE",
  SUM = "SUM",
  DISCOUNT = "DISCOUNT",
}

export interface FeeBreakdown {
  feeBreakDownType: FeeBreakDownType;
  originalEntityId: string;
  itemName: string;
  feeOverrideId: string | null;
  routeId: string | null;
  originalAmount: number | null;
  override: number | null;
  discount: number | null;
  payable: number | null;
  isDiscount: boolean;
  discountType: DiscountType | null;
  discountComputed: boolean;
  originalDiscountValue: number | null;
  discountModifiable: boolean;
}

export interface Payment {
  amount: number;
  paymentMethod: IdNameObject;
  referenceNumber?: string;
  paymentDate: string;
}

export interface TermFeeSummary {
  id: string;
  name: string;
  breakdowns: FeeBreakdown[] | null;
  total: number | null;
  paid: number | null;
  pending: number | null;
  paymentSummaries: Payment[] | null;
}

export interface GeneralSettings {
  institutionName?: string;
  institutionContactPhoneNumber?: string;
  institutionAccountsPhoneNumber?: string;
  institutionEmailAddress?: string;
  boxOffice?: string;
  institutionPhysicalAddress?: string;
  institutionMotto?: string;
  paymentInstructions?: string | null;
  mobileMoneyPaymentInstructions: string | null;
  bankPaymentInstructions: string | null;
}

export interface AttendanceSummary {
  admissionNumber: number;
  fullNames: string;
  schoolClassName: string;
  todayAttendanceStatus?: AttendanceStatus;
  totalRecords: number;
  presentCount: number;
  absentCount: number;
  presentPercentage: number;
  recentDays?: DailyAttendanceReport[];
}

export interface RankingExamScheduleReport {
  name: string;
  improved: boolean;
}

export interface RankingReport {
  admissionNumber: number;
  fullNames: string;
  schoolClassName?: string;
  academicYear?: IdNameObject;
  schoolTerm?: IdNameObject;
  grade?: string;
  topSubject?: string;
  topSubjectGrade?: string;
  progressPercentage?: number;
  previousExamSchedule?: RankingExamScheduleReport;
  exams?: RankingExamScheduleReport[];
}

export interface GuardianStudentDashboardReport {
  admissionNumber: number;
  fullNames: string;
  schoolClassName?: string;
  studentImage?: FileMin | null;
  pendingFees?: number;
  presentAttendancePercentage?: number;
  averagePerformancePercentage?: number;
  latestGrade?: string;
}

export interface GuardianDashboardReport {
  pendingFees?: number;
  presentAttendancePercentage?: number;
  averagePerformancePercentage?: number;
  students: GuardianStudentDashboardReport[];
}

/* eslint-disable react-refresh/only-export-components */
import { createContext, ReactNode, useContext, useState } from "react";
import {
  AcademicYear,
  AttendanceFilter,
  AttendanceReport,
  Student,
} from "../model/Model";

interface AttendanceContextProps {
  admissionNumber?: number;
  setAdmissionNumber: (admNo?: number) => void;
  student?: Student;
  setStudent: (data?: Student) => void;
  academicYears: AcademicYear[];
  setAcademicYears: (data: AcademicYear[]) => void;
  filterPayload: AttendanceFilter;
  setFilterPayload: (data: AttendanceFilter) => void;
  studentAttendances?: AttendanceReport;
  setStudentAttendances: (data?: AttendanceReport) => void;
  fetchingAttendance: boolean;
  setFetchingAttendance: (status: boolean) => void;
  errorMessage?: string;
  setErrorMessage: (msg?: string) => void;
}

const AttendanceContext = createContext<AttendanceContextProps | undefined>(
  undefined
);

export const useAttendance = () => {
  const context = useContext(AttendanceContext);
  if (!context) {
    throw new Error("useAttendance must be used within AttendanceProvider");
  }
  return context;
};

export const AttendanceProvider = ({ children }: { children: ReactNode }) => {
  const [admissionNumber, setAdmissionNumber] = useState<number>();
  const [student, setStudent] = useState<Student>();
  const [academicYears, setAcademicYears] = useState<AcademicYear[]>([]);
  const [fetchingAttendance, setFetchingAttendance] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string>();
  const [filterPayload, setFilterPayload] = useState<AttendanceFilter>({
    academicYear: null,
  });
  const [studentAttendances, setStudentAttendances] =
    useState<AttendanceReport>();

  return (
    <AttendanceContext.Provider
      value={{
        admissionNumber,
        setAdmissionNumber,
        student,
        setStudent,
        academicYears,
        setAcademicYears,
        filterPayload,
        setFilterPayload,
        studentAttendances,
        errorMessage,
        setErrorMessage,
        setStudentAttendances,
        fetchingAttendance,
        setFetchingAttendance,
      }}
    >
      {children}
    </AttendanceContext.Provider>
  );
};

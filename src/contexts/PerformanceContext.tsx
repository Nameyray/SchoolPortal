/* eslint-disable react-refresh/only-export-components */
import { createContext, ReactNode, useContext, useState } from "react";
import {
  AcademicYear,
  GenericFilter,
  Student,
  StudentRank,
} from "../model/Model";

interface PerformanceContextProps {
  admissionNumber?: number;
  setAdmissionNumber: (admNo?: number) => void;
  student?: Student;
  setStudent: (data?: Student) => void;
  academicYears: AcademicYear[];
  setAcademicYears: (data: AcademicYear[]) => void;
  filterPayload: GenericFilter;
  setFilterPayload: (data: GenericFilter) => void;
  studentRanks: StudentRank[];
  setStudentRanks: (data: StudentRank[]) => void;
  fetchingRank: boolean;
  setFetchingRank: (status: boolean) => void;
  errorMessage?: string;
  setErrorMessage: (msg?: string) => void;
  academicYearIdQueryParam: string | null;
  setAcademicYearIdQueryParam: (data: string | null) => void;
  schoolTermIdQueryParam: string | null;
  setSchoolTermIdQueryParam: (data: string | null) => void;
}

const PerformanceContext = createContext<PerformanceContextProps | undefined>(
  undefined
);

export const usePerformance = () => {
  const context = useContext(PerformanceContext);
  if (!context) {
    throw new Error("usePerformance must be used within PerformanceProvider");
  }
  return context;
};

export const PerformanceProvider = ({ children }: { children: ReactNode }) => {
  const [admissionNumber, setAdmissionNumber] = useState<number>();
  const [student, setStudent] = useState<Student>();
  const [academicYears, setAcademicYears] = useState<AcademicYear[]>([]);
  const [fetchingRank, setFetchingRank] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string>();
  const [filterPayload, setFilterPayload] = useState<GenericFilter>({
    academicYear: null,
    schoolTerm: null,
  });
  const [studentRanks, setStudentRanks] = useState<StudentRank[]>([]);
  const [academicYearIdQueryParam, setAcademicYearIdQueryParam] = useState<
    string | null
  >(null);
  const [schoolTermIdQueryParam, setSchoolTermIdQueryParam] = useState<
    string | null
  >(null);

  return (
    <PerformanceContext.Provider
      value={{
        admissionNumber,
        setAdmissionNumber,
        student,
        setStudent,
        academicYears,
        setAcademicYears,
        filterPayload,
        setFilterPayload,
        studentRanks,
        errorMessage,
        setErrorMessage,
        setStudentRanks,
        fetchingRank,
        setFetchingRank,
        academicYearIdQueryParam,
        setAcademicYearIdQueryParam,
        schoolTermIdQueryParam,
        setSchoolTermIdQueryParam,
      }}
    >
      {children}
    </PerformanceContext.Provider>
  );
};

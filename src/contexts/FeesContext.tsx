/* eslint-disable react-refresh/only-export-components */
import { createContext, ReactNode, useContext, useState } from "react";
import {
  AcademicYear,
  GenericFilter,
  Student,
  TermFeeSummary,
} from "../model/Model";

interface FeesContextProps {
  admissionNumber?: number;
  setAdmissionNumber: (admNo?: number) => void;
  student?: Student;
  setStudent: (data?: Student) => void;
  academicYears: AcademicYear[];
  setAcademicYears: (data: AcademicYear[]) => void;
  filterPayload: GenericFilter;
  setFilterPayload: (data: GenericFilter) => void;
  feeSummary?: TermFeeSummary;
  setFeeSummary: (data?: TermFeeSummary) => void;
  fetchingFees: boolean;
  setFetchingFees: (status: boolean) => void;
  errorMessage?: string;
  setErrorMessage: (msg?: string) => void;
}

const FeesContext = createContext<FeesContextProps | undefined>(undefined);

export const useFees = () => {
  const context = useContext(FeesContext);
  if (!context) {
    throw new Error("useFees must be used within FeesProvider");
  }
  return context;
};

export const FeesProvider = ({ children }: { children: ReactNode }) => {
  const [admissionNumber, setAdmissionNumber] = useState<number>();
  const [student, setStudent] = useState<Student>();
  const [academicYears, setAcademicYears] = useState<AcademicYear[]>([]);
  const [fetchingFees, setFetchingFees] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string>();
  const [filterPayload, setFilterPayload] = useState<GenericFilter>({
    academicYear: null,
    schoolTerm: null,
  });
  const [feeSummary, setFeeSummary] = useState<TermFeeSummary>();

  return (
    <FeesContext.Provider
      value={{
        admissionNumber,
        setAdmissionNumber,
        student,
        setStudent,
        academicYears,
        setAcademicYears,
        filterPayload,
        setFilterPayload,
        errorMessage,
        setErrorMessage,
        feeSummary,
        setFeeSummary,
        fetchingFees,
        setFetchingFees,
      }}
    >
      {children}
    </FeesContext.Provider>
  );
};

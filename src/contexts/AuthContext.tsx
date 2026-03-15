/* eslint-disable react-refresh/only-export-components */
import { createContext, ReactNode, useContext, useState } from "react";
import { AuthPage, GeneralSettings, Student } from "../model/Model";

interface AuthContextProps {
  currentAuthPage: AuthPage | null;
  setCurrentAuthPage: (data: AuthPage | null) => void;
  students: Student[];
  setStudents: (data: Student[]) => void;
  fetchingStudents: boolean;
  setFetchingStudents: (status: boolean) => void;
  reFetchStudents: boolean;
  setReFetchStudents: (status: boolean) => void;
  generalSettings?: GeneralSettings;
  setGeneralSettings: (data?: GeneralSettings) => void;
  reFetchGeneralSettings: boolean;
  setReFetchGeneralSettings: (status: boolean) => void;
}

const AuthContext = createContext<AuthContextProps | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
};

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [currentAuthPage, setCurrentAuthPage] = useState<AuthPage | null>(null);
  const [students, setStudents] = useState<Student[]>([]);
  const [fetchingStudents, setFetchingStudents] = useState(false);
  const [reFetchStudents, setReFetchStudents] = useState(false);
  const [generalSettings, setGeneralSettings] = useState<GeneralSettings>();
  const [reFetchGeneralSettings, setReFetchGeneralSettings] = useState(false);

  return (
    <AuthContext.Provider
      value={{
        currentAuthPage,
        setCurrentAuthPage,
        students,
        setStudents,
        fetchingStudents,
        setFetchingStudents,
        reFetchStudents,
        setReFetchStudents,
        generalSettings,
        setGeneralSettings,
        reFetchGeneralSettings,
        setReFetchGeneralSettings,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

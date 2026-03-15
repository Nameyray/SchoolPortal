/* eslint-disable react-hooks/preserve-manual-memoization */
import { useCallback, useEffect } from "react";
import { toast } from "react-toastify";
import { Fragment } from "react/jsx-runtime";
import { useAuth } from "../../contexts/AuthContext";
import { ApiClient } from "../../lib/ApiClient";
import { extractErrorMessage } from "../../lib/Helpers";
import {
  GeneralSettings,
  Student,
  TOASTIFY_AUTO_CLOSE_TIMEOUT,
} from "../../model/Model";
import { API_ROUTES } from "../../utils/Routes";
const apiClient = new ApiClient();

const AuthStateManager = () => {
  const {
    setStudents,
    reFetchStudents,
    setFetchingStudents,
    setReFetchStudents,
    reFetchGeneralSettings,
    setReFetchGeneralSettings,
    setGeneralSettings,
  } = useAuth();

  const fetchGeneralSettings = useCallback(async () => {
    try {
      //fetch data
      const settingsData = await apiClient.get<GeneralSettings>({
        url: API_ROUTES.GUARDIAN.SETTINGS,
      });

      setGeneralSettings(settingsData);
    } catch (err) {
      extractErrorMessage(err);
      setGeneralSettings(undefined);
    }
  }, []);

  const fetchStudents = useCallback(async () => {
    try {
      setFetchingStudents(true);

      //fetch data
      const listData = await apiClient.get<Student[]>({
        url: API_ROUTES.GUARDIAN.STUDENTS,
      });

      setStudents(listData);
    } catch (err) {
      const errorMessage = extractErrorMessage(err);
      toast.error(errorMessage || "Failed to fetch students", {
        autoClose: TOASTIFY_AUTO_CLOSE_TIMEOUT,
      });
    } finally {
      setFetchingStudents(false);
    }
  }, []);

  useEffect(() => {
    if (reFetchStudents) {
      fetchStudents();
      setReFetchStudents(false);
    }
  }, [reFetchStudents]);

  useEffect(() => {
    if (reFetchGeneralSettings) {
      fetchGeneralSettings();
      setReFetchGeneralSettings(false);
    }
  }, [reFetchGeneralSettings]);

  return <Fragment></Fragment>;
};
export default AuthStateManager;

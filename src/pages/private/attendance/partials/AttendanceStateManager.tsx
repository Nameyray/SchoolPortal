/* eslint-disable react-hooks/preserve-manual-memoization */
import { useCallback, useEffect } from "react";
import { toast } from "react-toastify";
import { Fragment } from "react/jsx-runtime";
import { useAttendance } from "../../../../contexts/AttendanceContext";
import { ApiClient } from "../../../../lib/ApiClient";
import { extractErrorMessage } from "../../../../lib/Helpers";
import {
  AcademicYear,
  AttendanceReport,
  ListApiResponse,
  Student,
  TOASTIFY_AUTO_CLOSE_TIMEOUT,
} from "../../../../model/Model";
import { API_ROUTES } from "../../../../utils/Routes";
const apiClient = new ApiClient();

const AttendanceStateManager = () => {
  const {
    admissionNumber,
    setStudent,
    setAcademicYears,
    setStudentAttendances,
    filterPayload,
    setErrorMessage,
    setFetchingAttendance,
  } = useAttendance();

  const fetchAttendances = useCallback(async () => {
    try {
      if (!admissionNumber || filterPayload.academicYear === null) return;

      setErrorMessage(undefined);
      setFetchingAttendance(true);
      //fetch data
      const dataPayload = await apiClient.get<AttendanceReport>({
        url: API_ROUTES.GUARDIAN.STUDENT_ATTENDANCES.replace(
          ":admissionNumber",
          "" + admissionNumber
        ).replace(":academicYearId", filterPayload.academicYear.value),
      });

      setStudentAttendances(dataPayload);
    } catch (err) {
      const errorMessage = extractErrorMessage(err);
      const errorMsg = errorMessage || "Failed to fetch student attendances";
      setErrorMessage(errorMsg);
      setStudentAttendances(undefined);
    } finally {
      setFetchingAttendance(false);
    }
  }, [admissionNumber, filterPayload]);

  const fetchAcademicYears = useCallback(async () => {
    try {
      if (!admissionNumber) return;
      //fetch data
      const listData = await apiClient.get<ListApiResponse<AcademicYear[]>>({
        url: API_ROUTES.GUARDIAN.ACADEMIC_YEAR.replace(
          ":admissionNumber",
          "" + admissionNumber
        ),
      });

      setAcademicYears(listData.list);
    } catch (err) {
      extractErrorMessage(err);
    }
  }, [admissionNumber]);

  const fetchStudent = useCallback(async () => {
    if (!admissionNumber) return;

    try {
      //fetch data
      const apiData = await apiClient.get<Student>({
        url: API_ROUTES.GUARDIAN.STUDENT.replace(
          ":admissionNumber",
          "" + admissionNumber
        ),
      });

      setStudent(apiData);
    } catch (err) {
      const errorMessage = extractErrorMessage(err);
      toast.error(errorMessage || "Failed to fetch student", {
        autoClose: TOASTIFY_AUTO_CLOSE_TIMEOUT,
      });
      setStudent(undefined);
    }
  }, [admissionNumber]);

  useEffect(() => {
    fetchStudent();
  }, [fetchStudent]);

  useEffect(() => {
    fetchAcademicYears();
  }, [fetchAcademicYears]);

  useEffect(() => {
    fetchAttendances();
  }, [fetchAttendances]);

  return <Fragment></Fragment>;
};
export default AttendanceStateManager;

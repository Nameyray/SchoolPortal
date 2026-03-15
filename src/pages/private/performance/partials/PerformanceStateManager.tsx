import { useCallback, useEffect } from "react";
import { toast } from "react-toastify";
import { Fragment } from "react/jsx-runtime";
import { usePerformance } from "../../../../contexts/PerformanceContext";
import { ApiClient } from "../../../../lib/ApiClient";
import { extractErrorMessage } from "../../../../lib/Helpers";
import {
  AcademicYear,
  ListApiResponse,
  Student,
  StudentRank,
  TOASTIFY_AUTO_CLOSE_TIMEOUT,
} from "../../../../model/Model";
import { API_ROUTES } from "../../../../utils/Routes";
const apiClient = new ApiClient();

const PerformanceStateManager = () => {
  const {
    admissionNumber,
    setStudent,
    setAcademicYears,
    setStudentRanks,
    filterPayload,
    setErrorMessage,
    setFetchingRank,
  } = usePerformance();

  const fetchStudentRanks = useCallback(async () => {
    try {
      if (
        !admissionNumber ||
        filterPayload.academicYear === null ||
        filterPayload.schoolTerm === null
      )
        return;

      setErrorMessage(undefined);
      setFetchingRank(true);
      //fetch data
      const listData = await apiClient.get<StudentRank[]>({
        url: API_ROUTES.GUARDIAN.STUDENT_RANKS.replace(
          ":admissionNumber",
          "" + admissionNumber
        )
          .replace(":academicYearId", filterPayload.academicYear.value)
          .replace(":schoolTermId", filterPayload.schoolTerm.value),
      });

      setStudentRanks(listData);
    } catch (err) {
      const errorMessage = extractErrorMessage(err);
      const errorMsg = errorMessage || "Failed to fetch student ranking";
      setErrorMessage(errorMsg);
      setStudentRanks([]);
    } finally {
      setFetchingRank(false);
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
    fetchStudentRanks();
  }, [fetchStudentRanks]);

  return <Fragment></Fragment>;
};
export default PerformanceStateManager;

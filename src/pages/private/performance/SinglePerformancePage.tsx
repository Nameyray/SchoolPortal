import { Fragment, useEffect } from "react";
import { useParams, useSearchParams } from "react-router-dom";
import StickyComponent from "../../../common/components/StickyComponent";
import { usePerformance } from "../../../contexts/PerformanceContext";
import {
  ACADEMIC_YEAR_ID_QUERY_PARAM_NAME,
  SCHOOL_TERM_ID_QUERY_PARAM_NAME,
} from "../../../model/Model";
import PerformanceAssessment from "./assessment/PerformanceAssessment";
import PerformanceAcademicYearFilter from "./partials/PerformanceAcademicYearFilter";
import PerformanceStateManager from "./partials/PerformanceStateManager";
import PerformanceStudentDetails from "./partials/PerformanceStudentDetails";

const SinglePerformancePage = () => {
  const { admissionNumber } = useParams();
  const [searchParams] = useSearchParams();
  const {
    student,
    setAdmissionNumber,
    setAcademicYearIdQueryParam,
    setSchoolTermIdQueryParam,
  } = usePerformance();

  const academicYearIdQueryParam = searchParams.get(
    ACADEMIC_YEAR_ID_QUERY_PARAM_NAME
  );
  const schoolTermIdQueryParam = searchParams.get(
    SCHOOL_TERM_ID_QUERY_PARAM_NAME
  );

  useEffect(() => {
    if (admissionNumber) {
      setAdmissionNumber(parseInt(admissionNumber));
    }
  }, [admissionNumber]);

  useEffect(() => {
    if (academicYearIdQueryParam) {
      setAcademicYearIdQueryParam(academicYearIdQueryParam);
    }
    if (schoolTermIdQueryParam) {
      setSchoolTermIdQueryParam(schoolTermIdQueryParam);
    }
  }, [academicYearIdQueryParam, schoolTermIdQueryParam]);

  return (
    <div className="fs-12">
      <PerformanceStateManager />
      {student && (
        <Fragment>
          <StickyComponent>
            <PerformanceStudentDetails />
            <hr className="m-0 p-0 border-light-grey" />
            <PerformanceAcademicYearFilter />
          </StickyComponent>
          <PerformanceAssessment />
        </Fragment>
      )}
    </div>
  );
};
export default SinglePerformancePage;

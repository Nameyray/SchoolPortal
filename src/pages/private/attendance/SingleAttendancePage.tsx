import { Fragment, useEffect } from "react";
import { useParams } from "react-router-dom";
import StickyComponent from "../../../common/components/StickyComponent";
import { useAttendance } from "../../../contexts/AttendanceContext";
import "./attendance.css";
import AttendanceAcademicYearFilter from "./partials/AttendanceAcademicYearFilter";
import AttendanceStateManager from "./partials/AttendanceStateManager";
import AttendancesView from "./partials/AttendancesView";

const SingleAttendancePage = () => {
  const { admissionNumber } = useParams();
  const { student, setAdmissionNumber } = useAttendance();

  useEffect(() => {
    if (admissionNumber) {
      setAdmissionNumber(parseInt(admissionNumber));
    }
  }, [admissionNumber]);

  return (
    <Fragment>
      <div className="fs-12 attendance-container">
        <AttendanceStateManager />
        {student && (
          <Fragment>
            <StickyComponent>
              <AttendanceAcademicYearFilter />
            </StickyComponent>
            <AttendancesView />
          </Fragment>
        )}
      </div>
    </Fragment>
  );
};
export default SingleAttendancePage;

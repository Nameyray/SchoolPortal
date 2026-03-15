import { Fragment } from "react/jsx-runtime";
import SpinnerNew from "../../../../common/components/SpinnerNew";
import { useAttendance } from "../../../../contexts/AttendanceContext";
import { AttendanceReport } from "../../../../model/Model";
import AttendanceMonthly from "./AttendanceMonthly";

const AttendancesView = () => {
  const { fetchingAttendance, errorMessage, studentAttendances } =
    useAttendance();
  return (
    <div className="container">
      <div className="p-5x">
        {fetchingAttendance && (
          <div className="mt-3">
            <SpinnerNew thinner={true} />
          </div>
        )}
        {!fetchingAttendance && errorMessage && (
          <div className="mt-3 alert alert-danger">{errorMessage}</div>
        )}
        {!fetchingAttendance &&
          !errorMessage &&
          studentAttendances &&
          studentAttendances.months.length > 0 && (
            <AttendancesViewContainer studentAttendances={studentAttendances} />
          )}
      </div>
    </div>
  );
};

interface Props {
  studentAttendances: AttendanceReport;
}
const AttendancesViewContainer: React.FC<Props> = ({ studentAttendances }) => {
  return (
    <Fragment>
      {studentAttendances.months.map((monthlyData, index) => (
        <AttendanceMonthly key={index} monthlyAttendance={monthlyData} />
      ))}
    </Fragment>
  );
};

export default AttendancesView;

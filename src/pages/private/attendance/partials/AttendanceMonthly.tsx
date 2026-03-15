/* eslint-disable @typescript-eslint/no-explicit-any */
import { faCalendarAlt } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Popover } from "bootstrap";
import { useEffect } from "react";
import { toTitleCase } from "../../../../lib/Helpers";
import {
  AttendanceStatusLabelCssClassName,
  AttendanceStatusTitle,
  MonthlyAttendanceReport,
} from "../../../../model/Model";

interface Props {
  monthlyAttendance: MonthlyAttendanceReport;
}

const getStatClass = (percentage: number) => {
  if (percentage >= 90) return "stat-good";
  if (percentage >= 75) return "stat-warning";
  return "stat-bad";
};

const AttendanceMonthly: React.FC<Props> = ({ monthlyAttendance }) => {
  useEffect(() => {
    document
      .querySelectorAll('[data-bs-toggle="popover"]')
      .forEach((el) => Popover.getOrCreateInstance(el));
  }, [monthlyAttendance.attendances]);

  return (
    <div className="stream-segment">
      <div className="row align-items-center">
        <div className="col-md-4">
          <span className="badge bg-success mb-2">Attendance</span>
          <h5 className="fw-bold mb-1 text-capitalize">
            {monthlyAttendance.schoolClassName}
          </h5>
          <p className="text-muted mb-0 text-capitalize">
            <FontAwesomeIcon icon={faCalendarAlt} className="me-1" />
            <span className="me-1">
              {monthlyAttendance.month.toLowerCase()}
            </span>
            <span>{monthlyAttendance.year}</span>
          </p>
        </div>
        <div className="col-md-4 text-center">
          <div className="d-inline-block">
            <div
              className={`stat-circle mx-auto ${getStatClass(
                monthlyAttendance.presentPercentage
              )}`}
              style={{
                ["--percent" as any]: monthlyAttendance.presentPercentage,
              }}
            >
              <span className="stat-text">
                {monthlyAttendance.presentPercentage}%
              </span>
            </div>
            <small className="text-muted d-block mt-2">Average</small>
          </div>
        </div>

        <div className="col-md-4 text-end">
          <div className="mb-1">
            Total Days: <b>{monthlyAttendance.totalRecords}</b>
          </div>
          <div className="mb-1">
            Present:{" "}
            <b className="text-success">{monthlyAttendance.presentCount}</b>
          </div>
          <div>
            Absent:{" "}
            <b className="text-danger">{monthlyAttendance.absentCount}</b>
          </div>
        </div>
      </div>

      <hr className="my-4" />

      <h6 className="fw-bold mb-3 small text-uppercase text-muted">
        <span className="me-1">{monthlyAttendance.month.toLowerCase()}</span>
        <span>{monthlyAttendance.year}</span> Attendance Grid
      </h6>
      {monthlyAttendance.attendances.length > 0 && (
        <div className="d-flex flex-wrap">
          {monthlyAttendance.attendances.map((attendance, index) => (
            <div
              key={index}
              tabIndex={index}
              className={`day-box ${
                AttendanceStatusLabelCssClassName[attendance.status]
              }`}
              data-bs-toggle="popover"
              data-bs-trigger="focus"
              data-bs-placement="top"
              data-bs-custom-class="custom-popover"
              data-bs-content={`${toTitleCase(monthlyAttendance.month)} ${
                attendance.dayOfMonth
              }: ${AttendanceStatusTitle[attendance.status]}`}
            >
              {attendance.dayOfMonth}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
export default AttendanceMonthly;

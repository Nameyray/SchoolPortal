import { useMemo } from "react";
import { Link } from "react-router-dom";
import { formatNumber, initialFromString } from "../../../../lib/Helpers";
import {
  AttendanceStatusLabelCssClassNameDarker,
  AttendanceStatusTitle,
  AttendanceSummary,
  NodeColor,
} from "../../../../model/Model";
import { APP_ROUTES } from "../../../../utils/Routes";

interface Props {
  index: number;
  attendanceSummary: AttendanceSummary;
}

const StudentAttendanceListItem: React.FC<Props> = ({
  index,
  attendanceSummary,
}) => {
  const nodeColorIndex = useMemo(
    () => (index <= 4 ? index : index % 5),
    [index]
  );
  return (
    <div className="attendance-strip p-3 shadow-sm ms-2 me-2 ml-0">
      <div className={`strip-indicator bg-${NodeColor[nodeColorIndex]}`}></div>
      <div className="row align-items-center g-3">
        <div className="col-md-3">
          <div className="d-flex align-items-center">
            <div
              className={`avatar-frame text-white d-flex justify-content-center align-items-center bg-${NodeColor[nodeColorIndex]}`}
            >
              <div className="fs-3 text-uppercase">
                {initialFromString(attendanceSummary.fullNames)}
              </div>
            </div>
            <div className="ms-1">
              <h6 className="fw-bold mb-0 text-capitalize">
                {attendanceSummary.fullNames}
              </h6>
              <span className="extra-small text-muted fw-bold text-uppercase">
                {attendanceSummary.schoolClassName}
              </span>
            </div>
          </div>
        </div>

        <div className="col-md-3">
          <div className="d-block mb-1 extra-small text-muted fw-bold text-uppercase">
            {attendanceSummary.recentDays &&
            attendanceSummary.recentDays.length > 0
              ? `Recent ${attendanceSummary.recentDays.length} Days`
              : ""}
          </div>
          <div className="d-flex align-items-center">
            {attendanceSummary.recentDays &&
              attendanceSummary.recentDays.length > 0 &&
              attendanceSummary.recentDays.map((recentDay, index) => (
                <span
                  key={index}
                  className={`attendance-mini-dot ${
                    AttendanceStatusLabelCssClassNameDarker[recentDay.status]
                  }`}
                  data-bs-toggle="popover"
                  data-bs-trigger="focus"
                  data-bs-placement="top"
                  data-bs-custom-class="custom-popover"
                  data-bs-content={`${recentDay.dayOfMonth} ${
                    recentDay.dayOfMonth
                  }: ${AttendanceStatusTitle[recentDay.status]}`}
                ></span>
              ))}
            <span className="ms-2 fw-bold">
              {attendanceSummary.todayAttendanceStatus
                ? `${
                    AttendanceStatusTitle[
                      attendanceSummary.todayAttendanceStatus
                    ]
                  } Today`
                : "Awaiting Mark..."}
            </span>
          </div>
        </div>

        <div className="col-md-4">
          <div className="d-flex justify-content-around text-center">
            <div>
              <span className="d-block extra-small text-muted fw-bold text-uppercase">
                Rate
              </span>
              <span className="fw-bold text-dark">
                {attendanceSummary.presentPercentage}%
              </span>
            </div>
            <div className="border-start ps-3">
              <span className="d-block extra-small text-muted fw-bold text-uppercase">
                Present
              </span>
              <span className="fw-bold text-primary">
                {formatNumber(attendanceSummary.presentCount, 0, 0)}
              </span>
            </div>
            <div className="border-start ps-3">
              <span className="d-block extra-small text-muted fw-bold text-uppercase">
                Absent
              </span>
              <span className="fw-bold text-danger">
                {formatNumber(attendanceSummary.absentCount, 0, 0)}
              </span>
            </div>
          </div>
        </div>

        <div className="col-md-2 text-md-end">
          {attendanceSummary.totalRecords > 0 && (
            <Link
              to={APP_ROUTES.PRIVATE.SINGLE_ATTENDANCE.replace(
                ":admissionNumber",
                `${attendanceSummary.admissionNumber}`
              )}
              className="btn btn-light border btn-action text-dark w-100"
            >
              View Logs
            </Link>
          )}
        </div>
      </div>
    </div>
  );
};
export default StudentAttendanceListItem;

import { useMemo } from "react";
import { initialFromString } from "../../../../lib/Helpers";
import {
  GuardianStudentDashboardReport,
  NodeColor,
} from "../../../../model/Model";

interface Props {
  student: GuardianStudentDashboardReport;
  index: number;
}
const StudentDashboardCard: React.FC<Props> = ({ index, student }) => {
  const nodeColorIndex = useMemo(
    () => (index <= 4 ? index : index % 5),
    [index],
  );

  return (
    <div className="student-card d-flex flex-column flex-lg-row border-success border-1">
      <div className="d-flex d-none d-lg-block">
        <div
          className={`div-rounded text-white fw-bold me-3 bg-${NodeColor[nodeColorIndex]}`}
        >
          <span className="fs-3 text-uppercase">
            {initialFromString(student.fullNames)}
          </span>
        </div>
      </div>
      <div className="flex-grow-1">
        <div className="d-flex justify-content-between">
          <div>
            <h4 className="mb-1 text-capitalize fw-bold">
              {student.fullNames}
            </h4>
            {student.schoolClassName && (
              <p className="text-muted mb-1 text-uppercase">
                {student.schoolClassName}
              </p>
            )}
          </div>
          <div className="text-end">
            <span
              className={`fee-status ${student.pendingFees && student.pendingFees > 0 ? "pending" : "paid"}`}
            >
              Fees{" "}
              {student.pendingFees && student.pendingFees > 0
                ? "Pending"
                : "Paid"}
            </span>
          </div>
        </div>
        <div className="row mt-3">
          <div className="col-4">
            <small className="text-muted">Attendance</small>
            <h5 className="mb-0 fw-bold">
              {student.presentAttendancePercentage
                ? `${student.presentAttendancePercentage}%`
                : "-"}
            </h5>
          </div>
          <div className="col-4">
            <small className="text-muted">Avg. Score</small>
            <h5 className="mb-0 fw-bold">
              {student.averagePerformancePercentage
                ? `${student.averagePerformancePercentage}%`
                : "-"}
            </h5>
          </div>
          <div className="col-4">
            <small className="text-muted">Last Exam</small>
            <h5 className="mb-0 fw-bold">{student.latestGrade || "-"}</h5>
          </div>
        </div>
      </div>
    </div>
  );
};
export default StudentDashboardCard;

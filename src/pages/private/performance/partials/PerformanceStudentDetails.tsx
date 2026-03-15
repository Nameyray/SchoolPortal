import {
  faCheckCircle,
  faCircleXmark,
  faIdCard,
  faLayerGroup,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Fragment, useMemo } from "react";
import { usePerformance } from "../../../../contexts/PerformanceContext";
import {
  studentFullNames,
  studentInitials,
  studentSchoolClassLabel,
} from "../../../../lib/Helpers";
import { StudentStatus } from "../../../../model/Model";

const PerformanceStudentDetails = () => {
  const { student } = usePerformance();
  const classAssignment = useMemo(
    () =>
      student && student.classAssignments && student.classAssignments.length > 0
        ? student.classAssignments.find((item) => item.current)
        : undefined,
    [student]
  );

  return (
    <Fragment>
      {student && (
        <div className="student-header py-3">
          <div className="container">
            <div className="d-flex align-items-center">
              <div>
                <div className="div-rounded bg-success text-white fw-bold me-3">
                  <span className="fs-3 text-uppercase">
                    {studentInitials(student)}
                  </span>
                </div>
              </div>
              <div>
                <h5 className="fw-bold mb-0 text-capitalize">
                  {studentFullNames(student)}
                </h5>
                <div className="d-flex flex-column flex-lg-row gap-3 text-muted extra-small fw-bold text-uppercase mt-1">
                  <span>
                    <FontAwesomeIcon icon={faIdCard} className="me-1" />
                    ADM:<span className="ms-1">{student.admissionNumber}</span>
                  </span>
                  {classAssignment && (
                    <span>
                      <FontAwesomeIcon icon={faLayerGroup} className="me-1" />
                      {studentSchoolClassLabel(classAssignment)}
                    </span>
                  )}
                  {student.status &&
                    student.status === StudentStatus.ACTIVE && (
                      <span className="text-success">
                        <FontAwesomeIcon
                          icon={faCheckCircle}
                          className="me-1"
                        />
                        Active Enrollment
                      </span>
                    )}
                  {student.status &&
                    student.status === StudentStatus.IN_ACTIVE && (
                      <span className="text-danger">
                        <FontAwesomeIcon
                          icon={faCircleXmark}
                          className="me-1"
                        />
                        Inactive
                      </span>
                    )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </Fragment>
  );
};
export default PerformanceStudentDetails;

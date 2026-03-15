/* eslint-disable react-hooks/preserve-manual-memoization */
import { Fragment, useCallback, useMemo } from "react";
import { Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { formatNumber, initialFromString } from "../../../../lib/Helpers";
import {
  ACADEMIC_YEAR_ID_QUERY_PARAM_NAME,
  NodeColor,
  NodeColorRev,
  RankingReport,
  SCHOOL_TERM_ID_QUERY_PARAM_NAME,
} from "../../../../model/Model";
import { APP_ROUTES } from "../../../../utils/Routes";

interface Props {
  index: number;
  rankingReport: RankingReport;
}

const StudentPerformanceListItem: React.FC<Props> = ({
  index,
  rankingReport,
}) => {
  const navigate = useNavigate();

  const nodeColorIndex = useMemo(
    () => (index <= 4 ? index : index % 5),
    [index]
  );

  const extraPills = useMemo(
    () =>
      rankingReport.exams && rankingReport.exams.length > 0
        ? 5 - rankingReport.exams.length
        : 5,
    [rankingReport.exams]
  );

  const statusWithTerm = useMemo(() => {
    if (
      !rankingReport.progressPercentage &&
      !rankingReport.previousExamSchedule
    ) {
      return;
    }

    let statWithTerm = "";
    if (
      rankingReport.progressPercentage &&
      rankingReport.progressPercentage > 0
    ) {
      statWithTerm += "Improving";
    } else if (
      rankingReport.progressPercentage &&
      rankingReport.progressPercentage < 0
    ) {
      statWithTerm += "Declined";
    }

    if (rankingReport.previousExamSchedule) {
      statWithTerm += " vs " + rankingReport.previousExamSchedule.name;
    }

    return statWithTerm.trim();
  }, [rankingReport.progressPercentage, rankingReport.previousExamSchedule]);

  const viewSinglePerformance = useCallback(() => {
    if (!rankingReport.exams || rankingReport.exams.length === 0) return;

    let queryParams = "";
    if (rankingReport.academicYear && rankingReport.schoolTerm) {
      queryParams = `?${ACADEMIC_YEAR_ID_QUERY_PARAM_NAME}=${rankingReport.academicYear.id}&${SCHOOL_TERM_ID_QUERY_PARAM_NAME}=${rankingReport.schoolTerm.id}`;
    }

    navigate(
      APP_ROUTES.PRIVATE.SINGLE_PERFORMANCE.replace(
        ":admissionNumber",
        "" + rankingReport.admissionNumber
      ) + queryParams
    );
  }, [rankingReport]);

  return (
    <div className="academic-row ms-2 me-2 ml-0">
      <div className="row align-items-center">
        <div className="col-lg-3">
          <div className="d-flex align-items-center">
            <div className="position-relative me-3">
              <div
                className={`div-rounded text-white fw-bold me-3 bg-${NodeColor[nodeColorIndex]}`}
              >
                <span className="fs-3 text-uppercase">
                  {initialFromString(rankingReport.fullNames)}
                </span>
              </div>
            </div>
            <div>
              <h6 className="fw-bold mb-0 text-capitalize">
                {rankingReport.fullNames}
              </h6>
              <span className="extra-small text-muted fw-bold text-uppercase">
                {rankingReport.schoolClassName || ""}
              </span>
            </div>
          </div>
        </div>

        <div className="col-lg-2 col-6 mt-3 mt-lg-0 text-center">
          <div
            className={`grade-display mx-auto border-${NodeColor[nodeColorIndex]}-subtle`}
          >
            <span className={`letter text-${NodeColor[nodeColorIndex]}`}>
              {rankingReport.grade || "-"}
            </span>
            <span className="label">
              {rankingReport.grade ? "Current" : ""}
            </span>
          </div>
        </div>

        <div className="col-lg-3 col-6 mt-3 mt-lg-0">
          <div className="text-center text-lg-start">
            <span className="extra-small fw-bold text-muted text-uppercase d-block mb-2">
              Term Progress
            </span>
            <div className="d-flex justify-content-center justify-content-lg-start align-items-center">
              {rankingReport.exams &&
                rankingReport.exams.length > 0 &&
                rankingReport.exams.map((exam, index) => (
                  <div
                    key={index}
                    className={`step-pill active-${
                      exam.improved ? "up" : "down"
                    }`}
                  ></div>
                ))}
              {extraPills >= 0
                ? Array.from({ length: 5 }).map((_, index) => (
                    <div key={index} className="step-pill"></div>
                  ))
                : null}
              {rankingReport.progressPercentage && (
                <span
                  className={`ms-2 fw-bold text-${
                    rankingReport.progressPercentage > 0 ? "success" : "danger"
                  }`}
                >
                  {formatNumber(rankingReport.progressPercentage, 1, 1)}%
                </span>
              )}
            </div>
            <span className=" text-muted mt-1 d-block">
              {statusWithTerm || ""}
            </span>
          </div>
        </div>

        <div className="col-lg-2 d-none d-lg-block">
          <span className="extra-small fw-bold text-muted text-uppercase d-block mb-1">
            Top Subject
          </span>
          <span
            className={`badge rounded-pill px-3 fw-bold text-capitalize bg-${NodeColorRev[nodeColorIndex]}-subtle text-${NodeColorRev[nodeColorIndex]}`}
          >
            {rankingReport.topSubject && (
              <Fragment>
                {rankingReport.topSubject}
                {rankingReport.topSubjectGrade && (
                  <span className="ms-1">
                    ({rankingReport.topSubjectGrade})
                  </span>
                )}
              </Fragment>
            )}
            {!rankingReport.topSubject && <span>-</span>}
          </span>
        </div>

        {rankingReport.exams && rankingReport.exams.length > 0 && (
          <div className="col-lg-2 text-end pt-3 pt-lg-0">
            <Button
              onClick={viewSinglePerformance}
              className="btn btn-view-records btn-sm w-100"
            >
              View Results
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};
export default StudentPerformanceListItem;

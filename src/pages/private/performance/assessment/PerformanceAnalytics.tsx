import { faDownload } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Fragment, useCallback, useMemo, useState } from "react";
import { toast } from "react-toastify";
import SpinnerNew from "../../../../common/components/SpinnerNew";
import { usePerformance } from "../../../../contexts/PerformanceContext";
import { extractErrorMessage } from "../../../../lib/Helpers";
import { readFileAndOpen } from "../../../../lib/Utils";
import {
  FileMimeType,
  RankColorMap,
  RankIconMap,
  RankLabelMap,
  TOASTIFY_AUTO_CLOSE_TIMEOUT,
} from "../../../../model/Model";
import { API_ROUTES } from "../../../../utils/Routes";

const PerformanceAnalytics = () => {
  const { studentRanks, filterPayload, student } = usePerformance();
  const [processing, setProcessing] = useState(false);

  const studentRank = useMemo(
    () =>
      studentRanks.length > 0
        ? studentRanks[studentRanks.length - 1]
        : undefined,
    [studentRanks],
  );

  const downloadFile = useCallback(async () => {
    try {
      if (
        !student ||
        !filterPayload ||
        !filterPayload.academicYear ||
        !filterPayload.schoolTerm
      )
        return;

      setProcessing(true);

      const url = API_ROUTES.GUARDIAN.STUDENT_RANK_REPORT_FORM.replace(
        ":admissionNumber",
        "" + student.admissionNumber,
      )
        .replace(":academicYearId", "" + filterPayload.academicYear.value)
        .replace(":schoolTermId", "" + filterPayload.schoolTerm.value);
      const fileName = `termly-fee-invoice-${student.admissionNumber}-${filterPayload.academicYear.label}-${filterPayload.schoolTerm.label}`;

      await readFileAndOpen({
        mimeType: FileMimeType.PDF,
        url,
        fileName,
      });
    } catch (err) {
      const errorMessage = extractErrorMessage(err);
      toast.error(errorMessage || "Failed to generate termly report form", {
        autoClose: TOASTIFY_AUTO_CLOSE_TIMEOUT,
      });
    } finally {
      setProcessing(false);
    }
  }, [filterPayload, student]);

  return (
    <Fragment>
      {studentRank && (
        <Fragment>
          <div className="card border-0 p-3 mb-4 border-top border-success border-4 shadow-sm">
            <h6 className="text-muted extra-small fw-bold text-uppercase fs-14">
              {filterPayload && filterPayload.schoolTerm && (
                <span className="me-1">{filterPayload.schoolTerm.label}</span>
              )}
              Analytics
            </h6>
            <div className="d-flex justify-content-between align-items-end mt-3">
              <div>
                <h2 className="fw-bold mb-0 text-uppercase">
                  {studentRank.rank.ranking.grading.grade}
                </h2>
                <small
                  className={`fw-bold text-${RankColorMap[studentRank.status]}`}
                >
                  <FontAwesomeIcon
                    icon={RankIconMap[studentRank.status]}
                    className="me-1"
                  />
                  {RankLabelMap[studentRank.status]}
                </small>
              </div>
              <div className="text-end">
                <span className="d-block extra-small text-muted fw-bold">
                  POSITION
                </span>
                <span className="fw-bold">
                  {studentRank.position.position} /{" "}
                  {studentRank.position.totalStudents}
                </span>
              </div>
            </div>
            <hr />
            {student && (
              <button
                disabled={processing}
                onClick={downloadFile}
                className="btn btn-outline-success btn-sm w-100 mb-2 mt-2"
              >
                <FontAwesomeIcon icon={faDownload} className="me-1" />
                {processing ? "Downloading" : "Download"} Report
                {processing && (
                  <span className="ms-1">
                    <SpinnerNew thinner smaller />
                  </span>
                )}
              </button>
            )}
          </div>
        </Fragment>
      )}
    </Fragment>
  );
};
export default PerformanceAnalytics;

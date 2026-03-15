import { faFilePdf } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Fragment, useCallback, useState } from "react";
import { toast } from "react-toastify";
import SpinnerNew from "../../../../common/components/SpinnerNew";
import { extractErrorMessage, formatNumber } from "../../../../lib/Helpers";
import { readFileAndOpen } from "../../../../lib/Utils";
import {
  FeeBreakDownType,
  FileMimeType,
  GenericFilter,
  Student,
  TermFeeSummary,
  TOASTIFY_AUTO_CLOSE_TIMEOUT,
} from "../../../../model/Model";
import { API_ROUTES } from "../../../../utils/Routes";
const currency = import.meta.env.VITE_APP_CURRENCY;

interface Props {
  feeSummary: TermFeeSummary;
  filterPayload: GenericFilter;
  student: Student;
}

const FeeBreakdown: React.FC<Props> = ({
  feeSummary,
  filterPayload,
  student,
}) => {
  const [processing, setProcessing] = useState(false);

  const downloadFile = useCallback(async () => {
    try {
      if (
        !filterPayload ||
        !filterPayload.academicYear ||
        !filterPayload.schoolTerm
      )
        return;

      setProcessing(true);

      const url = API_ROUTES.GUARDIAN.FEE_TERMLY_INVOICE.replace(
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
      toast.error(errorMessage || "Failed to generate termly invoice", {
        autoClose: TOASTIFY_AUTO_CLOSE_TIMEOUT,
      });
    } finally {
      setProcessing(false);
    }
  }, [filterPayload, student]);

  return (
    <Fragment>
      {feeSummary.breakdowns && feeSummary.breakdowns.length > 0 && (
        <div className="card h-100 p-4 shadow-sm">
          <h6 className="fw-bold mb-3 text-uppercase small text-muted">
            Fee Breakdown
          </h6>
          {feeSummary.breakdowns.map((breakdown, index) => {
            if (!breakdown.payable) {
              return <></>;
            }

            return (
              <div
                key={index}
                className={`fee-item-row d-flex justify-content-between ${
                  breakdown.feeBreakDownType === FeeBreakDownType.DISCOUNT
                    ? "text-decoration-line-through"
                    : ""
                }`}
              >
                <span className="text-muted text-capitalize">
                  {breakdown.itemName}
                </span>
                <span className="fw-bold small">
                  {currency}
                  {!breakdown.isDiscount && (
                    <span className="ms-1">
                      {breakdown.payable != null
                        ? formatNumber(breakdown.payable)
                        : 0}
                    </span>
                  )}
                  {breakdown.isDiscount && (
                    <span className="ms-1">
                      {breakdown.discount != null
                        ? formatNumber(breakdown.discount)
                        : 0}
                    </span>
                  )}
                </span>
              </div>
            );
          })}
          <div className="mt-auto pt-3 text-center">
            <button
              disabled={processing}
              onClick={downloadFile}
              className="btn btn-link text-success btn-sm fw-bold text-decoration-none p-0"
            >
              <FontAwesomeIcon icon={faFilePdf} className="me-1" />
              {processing ? "Downloading" : "Download"} Term Invoice
              {processing && (
                <span className="ms-1">
                  <SpinnerNew thinner smaller />
                </span>
              )}
            </button>
          </div>
        </div>
      )}
    </Fragment>
  );
};
export default FeeBreakdown;

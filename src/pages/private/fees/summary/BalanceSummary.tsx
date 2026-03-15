import { Fragment, useMemo, useState } from "react";
import PaymentInstructionsModal from "../../../../common/components/PaymentInstructionsModal";
import { useAuth } from "../../../../contexts/AuthContext";
import {
  dateStringToFormattedDate,
  formatNumber,
} from "../../../../lib/Helpers";
import {
  GENERIC_HUMAN_READABLE_DATE_REV,
  GenericFilter,
  TermFeeSummary,
} from "../../../../model/Model";
const currency = import.meta.env.VITE_APP_CURRENCY;

interface Props {
  feeSummary: TermFeeSummary;
  filterPayload: GenericFilter;
}

const BalanceSummary: React.FC<Props> = ({ feeSummary, filterPayload }) => {
  const { generalSettings } = useAuth();
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const paymentPercentage = useMemo(
    () =>
      Math.round(
        feeSummary.total && feeSummary.total > 0 && feeSummary.paid
          ? (feeSummary.paid * 100) / feeSummary.total
          : 0
      ),
    [feeSummary]
  );

  const lastPayment = useMemo(() => {
    if (
      !feeSummary.paymentSummaries ||
      feeSummary.paymentSummaries.length === 0
    )
      return;

    return feeSummary.paymentSummaries[feeSummary.paymentSummaries.length - 1];
  }, [feeSummary]);

  return (
    <Fragment>
      {generalSettings && generalSettings.paymentInstructions && (
        <PaymentInstructionsModal
          show={showPaymentModal}
          setShow={setShowPaymentModal}
          generalSettings={generalSettings}
        />
      )}
      <div className="card fees-header-card p-4 h-100 shadow">
        <div className="row align-items-center">
          <div className="col-md-7">
            <p className="text-uppercase opacity-75 fw-bold text-capitalize p-0 m-0 mb-2">
              Current Balance ({filterPayload.schoolTerm?.label})
            </p>
            <h1 className="display-5 fw-bold mb-3">
              {currency}
              <span className="ms-2">
                <br />
                {feeSummary.total ? formatNumber(feeSummary.total) : 0}
              </span>
            </h1>
            {lastPayment && (
              <p className="opacity-75">
                Last payment: {currency}
                <span className="ms-1 me-1">
                  {formatNumber(lastPayment.amount)}
                </span>
                on
                <span className="ms-1">
                  {dateStringToFormattedDate(
                    lastPayment.paymentDate,
                    GENERIC_HUMAN_READABLE_DATE_REV
                  )}
                </span>
              </p>
            )}

            <div className="mt-4">
              <div className="d-flex justify-content-between mb-2 fw-bold">
                <span className="opacity-75">
                  Paid: {currency}
                  <span className="ms-1">
                    {feeSummary.paid ? formatNumber(feeSummary.paid) : 0}
                  </span>
                </span>
                <span>{paymentPercentage}% Cleared</span>
              </div>
              <div className="progress fee-progress">
                <div
                  className="progress-bar fee-progress-bar"
                  style={{ width: `${paymentPercentage}%` }}
                ></div>
              </div>
            </div>
          </div>
          {generalSettings &&
            generalSettings.paymentInstructions &&
            feeSummary.pending &&
            feeSummary.pending > 0 && (
              <div className="col-md-5 text-md-end mt-4 mt-md-0">
                <button
                  className="btn btn-light btn-lg px-4 fw-bold text-success shadow-sm"
                  onClick={() => setShowPaymentModal(true)}
                >
                  <i className="fas fa-mobile-screen me-2"></i>Pay Balance
                </button>
              </div>
            )}
        </div>
      </div>
    </Fragment>
  );
};

export default BalanceSummary;

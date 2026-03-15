/* eslint-disable react-hooks/preserve-manual-memoization */
import { useMemo } from "react";
import { formatNumber } from "../../../../lib/Helpers";
import { Student } from "../../../../model/Model";
import "../fees.css";
const currency = import.meta.env.VITE_APP_CURRENCY;

interface Props {
  students: Student[];
}
const StudentFeeListSummary: React.FC<Props> = ({ students }) => {
  const { totalFee, paidFee, balance } = useMemo(() => {
    let totalFee = 0;
    let paidFee = 0;
    let balance = 0;
    for (const student of students) {
      totalFee +=
        (student.paidFees ? student.paidFees : 0) +
        (student.pendingFees ? student.pendingFees : 0);
      paidFee += student.paidFees ? student.paidFees : 0;
      balance += student.pendingFees ? student.pendingFees : 0;
    }
    return { totalFee, paidFee, balance };
  }, [students]);
  const paymentPercentage = useMemo(
    () => Math.round(totalFee > 0 ? (paidFee * 100) / totalFee : 0),
    [totalFee, paidFee]
  );

  return (
    <div className="fees-container h-100">
      <div className="card fees-header-card p-4 h-100 shadow">
        <div className="row align-items-center h-100">
          <div className="col-md-12">
            <h4 className="text-uppercase opacity-75 fw-bold text-capitalize p-0 m-0 mb-2">
              Total Family Fees
            </h4>
            <h1 className="display-6 fw-bold mb-3">
              {currency}
              <span className="ms-2">
                <br />
                {formatNumber(totalFee)}
              </span>
            </h1>

            <div className="mt-4">
              <div className="d-flex justify-content-between mb-2 fw-bold">
                <span className="opacity-75">
                  Paid: {currency}
                  <span className="ms-1">{formatNumber(paidFee)}</span>
                </span>
                <span>{paymentPercentage}% Cleared</span>
              </div>
              <div className="progress fee-progress">
                <div
                  className="progress-bar fee-progress-bar"
                  style={{ width: `${paymentPercentage}%` }}
                ></div>
              </div>
              {balance > 0 && (
                <p className="text-end fw-bold mt-1">
                  Balance: {formatNumber(balance)}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default StudentFeeListSummary;

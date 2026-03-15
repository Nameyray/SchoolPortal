/* eslint-disable react-hooks/preserve-manual-memoization */
import {
  faCheckCircle,
  faEye,
  faFileInvoice,
  faLayerGroup,
  faWallet,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Fragment, useCallback, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import PaymentInstructionsModal from "../../../../common/components/PaymentInstructionsModal";
import { useAuth } from "../../../../contexts/AuthContext";
import {
  formatNumber,
  studentFullNames,
  studentInitials,
  studentSchoolClassLabel,
} from "../../../../lib/Helpers";
import { NodeColor, Student } from "../../../../model/Model";
import { APP_ROUTES } from "../../../../utils/Routes";
const currency = import.meta.env.VITE_APP_CURRENCY;

interface Props {
  index: number;
  student: Student;
}
const StudentFeeListItem: React.FC<Props> = ({ index, student }) => {
  const navigate = useNavigate();
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const { generalSettings } = useAuth();

  const nodeColorIndex = useMemo(
    () => (index <= 4 ? index : index % 5),
    [index]
  );

  const totalFee = useMemo(
    () =>
      (student.paidFees ? student.paidFees : 0) +
      (student.pendingFees ? student.pendingFees : 0),
    [student]
  );
  const paymentPercentage = useMemo(
    () =>
      Math.round(
        student.paidFees != null && totalFee > 0
          ? (student.paidFees * 100) / totalFee
          : 0
      ),
    [student, totalFee]
  );

  const classAssignment = useMemo(
    () =>
      student && student.classAssignments && student.classAssignments.length > 0
        ? student.classAssignments.find((item) => item.current)
        : undefined,
    [student]
  );

  const onClickButton = useCallback(() => {
    navigate(
      APP_ROUTES.PRIVATE.SINGLE_FEES.replace(
        ":admissionNumber",
        `${student.admissionNumber}`
      )
    );
  }, [student]);

  return (
    <Fragment>
      {paymentPercentage !== 100 &&
        generalSettings &&
        generalSettings.paymentInstructions && (
          <PaymentInstructionsModal
            show={showPaymentModal}
            setShow={setShowPaymentModal}
            generalSettings={generalSettings}
          />
        )}
      <div className="card student-card shadow-sm h-100 p-3 position-relative  text-capitalize">
        <span
          className={`status-badge ${
            student.pendingFees && student.pendingFees > 0
              ? "balance-pending"
              : "balance-cleared"
          }`}
        >
          {student.pendingFees && student.pendingFees > 0
            ? "Pending"
            : "Cleared"}
        </span>

        <div className="text-center mt-3 d-flex flex-column align-items-center">
          <div>
            <div
              className={`div-rounded bg-${NodeColor[nodeColorIndex]} text-white fw-bold avatar-lg`}
            >
              <span className="fs-3 text-uppercase">
                {studentInitials(student)}
              </span>
            </div>
          </div>
          <div>
            <h5 className="fw-bold mb-1">{studentFullNames(student)}</h5>
          </div>
          <div>
            <p className="text-muted extra-small fw-bold text-uppercase">
              {classAssignment && (
                <span>
                  <FontAwesomeIcon icon={faLayerGroup} className="me-1" />
                  {studentSchoolClassLabel(classAssignment)}
                  <span className="ms-1 me-1">•</span>
                </span>
              )}
              <span className="me-1">REG:</span>
              <span>{student.admissionNumber}</span>
            </p>
          </div>
        </div>

        <div className="bg-light rounded-3 p-3 my-3">
          <div className="d-flex justify-content-between mb-2">
            <span className="text-muted">Balance</span>
            {student.pendingFees != null && (
              <span
                className={`fw-bold ${
                  student.pendingFees && student.pendingFees > 0
                    ? "text-danger"
                    : "text-success"
                }`}
              >
                {currency}
                <span className="ms-1">
                  {formatNumber(student.pendingFees)}
                </span>
              </span>
            )}
          </div>
          <div className="progress progress-thin mb-1">
            <div
              className="progress-bar bg-success"
              style={{ width: `${paymentPercentage}%` }}
            ></div>
          </div>
          <div className="d-flex justify-content-between">
            <span>{paymentPercentage}% Paid</span>
            {paymentPercentage === 100 ? (
              <span className="text-muted text-success">
                <FontAwesomeIcon icon={faCheckCircle} /> Fully Cleared
              </span>
            ) : (
              <span className="text-muted">
                {totalFee > 0 ? `Goal: ${formatNumber(totalFee)}` : ""}
              </span>
            )}
          </div>
        </div>

        {paymentPercentage === 100 && (
          <div className="row g-2 mt-auto">
            <div className="col-12">
              <Link
                to="#"
                className="btn btn-outline-success btn-sm w-100 fw-bold py-2"
                onClick={onClickButton}
              >
                <FontAwesomeIcon icon={faFileInvoice} className="me-1" />
                Details
              </Link>
            </div>
          </div>
        )}
        {paymentPercentage !== 100 && (
          <div className="row g-2 mt-auto">
            <div className="col-6">
              <Link
                to="#"
                className="btn btn-outline-secondary btn-sm w-100 fw-bold py-2"
                onClick={onClickButton}
              >
                <FontAwesomeIcon icon={faEye} className="me-1" />
                Details
              </Link>
            </div>
            <div className="col-6">
              <button
                className="btn btn-pay-quick btn-sm w-100 py-2"
                onClick={() => setShowPaymentModal(true)}
              >
                <FontAwesomeIcon icon={faWallet} className="me-1" />
                Pay
              </button>
            </div>
          </div>
        )}
      </div>
    </Fragment>
  );
};
export default StudentFeeListItem;

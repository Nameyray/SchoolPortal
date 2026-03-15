import { Col, Row } from "react-bootstrap";
import { useAuth } from "../../../../contexts/AuthContext";
import {
  dateStringToFormattedDate,
  formatNumber,
} from "../../../../lib/Helpers";
import {
  GENERIC_HUMAN_READABLE_DATE_REV,
  GenericFilter,
  Payment,
} from "../../../../model/Model";

const currency = import.meta.env.VITE_APP_CURRENCY;

interface Props {
  paymentSummaries: Payment[];
  filterPayload: GenericFilter;
}

const PaymentHistory: React.FC<Props> = ({
  filterPayload,
  paymentSummaries,
}) => {
  const { generalSettings } = useAuth();
  return (
    <Row className="mb-1">
      <Col md={12}>
        <div className="card shadow-sm overflow-hidden">
          <div className="card-header bg-white py-3 border-bottom d-flex justify-content-between align-items-center">
            <h6 className="mb-0 fw-bold text-uppercase extra-small text-muted">
              Transaction History
            </h6>
            <span className="badge bg-light text-dark border fw-normal text-capitalize">
              Showing
              {filterPayload.academicYear && (
                <span className="ms-1 me-1">
                  {filterPayload.academicYear.label}
                </span>
              )}
              -
              {filterPayload.schoolTerm && (
                <span className="ms-1">{filterPayload.schoolTerm.label}</span>
              )}
            </span>
          </div>
          <div className="table-responsive">
            <table className="table table-hover align-middle mb-0">
              <thead className="bg-light">
                <tr className="extra-small text-uppercase text-muted">
                  <th className="ps-4 py-3">Reference</th>
                  <th>Method</th>
                  <th>Date</th>
                  <th>Amount</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {paymentSummaries.map((paymentSummary, index) => (
                  <tr key={index}>
                    <td className="ps-4">
                      <span className="fw-bold text-dark d-block small text-uppercase">
                        {paymentSummary.referenceNumber
                          ? "#" + paymentSummary.referenceNumber
                          : "-"}
                      </span>
                    </td>
                    <td className="text-capitalize">
                      {paymentSummary.paymentMethod.name}
                    </td>
                    <td>
                      {dateStringToFormattedDate(
                        paymentSummary.paymentDate,
                        GENERIC_HUMAN_READABLE_DATE_REV
                      )}
                    </td>
                    <td className="fw-bold text-success">
                      {currency}
                      <span className="ms-1">
                        {formatNumber(paymentSummary.amount)}
                      </span>
                    </td>
                    <td>
                      <span className="status-pill pill-paid">Confirmed</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {generalSettings &&
            generalSettings.institutionAccountsPhoneNumber && (
              <div className="card-footer bg-white text-center py-3 border-top-0">
                <p className="text-muted extra-small mb-0">
                  Contact
                  <b className="ms-1 me-1">
                    {generalSettings.institutionAccountsPhoneNumber}
                  </b>
                  for immediate updates.
                </p>
              </div>
            )}
        </div>
      </Col>
    </Row>
  );
};
export default PaymentHistory;

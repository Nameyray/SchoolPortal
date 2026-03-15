import { Fragment } from "react";
import { Col, Row } from "react-bootstrap";
import SpinnerNew from "../../../../common/components/SpinnerNew";
import { useFees } from "../../../../contexts/FeesContext";
import {
  GenericFilter,
  Student,
  TermFeeSummary,
} from "../../../../model/Model";
import "../fees.css";
import BalanceSummary from "./BalanceSummary";
import FeeBreakdown from "./FeeBreakdown";
import PaymentHistory from "./PaymentHistory";

const FeeSummaryView = () => {
  const { fetchingFees, errorMessage, feeSummary, filterPayload, student } =
    useFees();
  return (
    <div className="container fees-container">
      <div className="p-5x">
        {fetchingFees && (
          <div className="mt-3">
            <SpinnerNew thinner={true} />
          </div>
        )}
        {!fetchingFees && errorMessage && (
          <div className="mt-3 alert alert-danger">{errorMessage}</div>
        )}
        {!fetchingFees && feeSummary && student && (
          <FeeSummaryViewContainer
            feeSummary={feeSummary}
            filterPayload={filterPayload}
            student={student}
          />
        )}
      </div>
    </div>
  );
};

interface Props {
  feeSummary: TermFeeSummary;
  filterPayload: GenericFilter;
  student: Student;
}
const FeeSummaryViewContainer: React.FC<Props> = ({
  feeSummary,
  filterPayload,
  student,
}) => {
  return (
    <Fragment>
      <Row className="g-4 mb-4">
        <Col lg={8} className="mt-5">
          <BalanceSummary
            feeSummary={feeSummary}
            filterPayload={filterPayload}
          />
        </Col>
        <Col lg={4} className="mt-3 mt-lg-5">
          <FeeBreakdown
            feeSummary={feeSummary}
            filterPayload={filterPayload}
            student={student}
          />
        </Col>
      </Row>
      {feeSummary.paymentSummaries &&
        feeSummary.paymentSummaries.length > 0 && (
          <PaymentHistory
            paymentSummaries={feeSummary.paymentSummaries}
            filterPayload={filterPayload}
          />
        )}
    </Fragment>
  );
};

export default FeeSummaryView;

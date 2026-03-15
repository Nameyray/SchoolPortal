import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Accordion, Badge, Col, Row } from "react-bootstrap";
import SpinnerNew from "../../../../common/components/SpinnerNew";
import { usePerformance } from "../../../../contexts/PerformanceContext";
import {
  ExamIconMap,
  RankColorMap,
  StudentRank,
} from "../../../../model/Model";
import PerformanceAnalytics from "./PerformanceAnalytics";
import PerformanceExamAssessment from "./PerformanceExamAssessment";

const PerformanceAssessment = () => {
  const { fetchingRank, errorMessage, studentRanks } = usePerformance();
  return (
    <div className="container">
      <div>
        {fetchingRank && (
          <div className="mt-3">
            <SpinnerNew thinner={true} />
          </div>
        )}
        {!fetchingRank && errorMessage && (
          <div className="mt-3 alert alert-danger">{errorMessage}</div>
        )}
        {!fetchingRank && studentRanks.length > 0 && (
          <PerformanceAssessmentContainer studentRanks={studentRanks} />
        )}
      </div>
    </div>
  );
};

interface Props {
  studentRanks: StudentRank[];
}
const PerformanceAssessmentContainer: React.FC<Props> = ({ studentRanks }) => {
  return (
    <Row>
      <Col lg={3} className="mt-5">
        <PerformanceAnalytics />
      </Col>
      <Col lg={9} className="mt-3 mt-lg-5">
        <h6 className="fw-bold mb-3 text-uppercase text-muted fs-14">
          Examinations & Assessments
        </h6>
        <Accordion
          className="shadow-sm"
          defaultActiveKey={studentRanks[0].rank.examSchedule.id}
        >
          {studentRanks.map((studentRank, index) => {
            const iconIndex = index <= 5 ? index : index % 6;
            return (
              <Accordion.Item
                key={index}
                eventKey={studentRank.rank.examSchedule.id}
                className="border-0 mb-3 shadow-sm rounded overflow-hidden"
              >
                <Accordion.Header className="fw-bold">
                  <div className="d-flex justify-content-between w-100 me-3 text-capitalize">
                    <span>
                      <FontAwesomeIcon
                        icon={ExamIconMap[iconIndex]}
                        className={`me-2 text-${
                          RankColorMap[studentRank.status]
                        }`}
                      />
                      {studentRank.rank.examSchedule.name}
                      <span className="ms-1">
                        ({studentRank.rank.schoolClass.name})
                      </span>
                    </span>
                    <Badge
                      bg={`${RankColorMap[studentRank.status]}-subtle`}
                      text={RankColorMap[studentRank.status]}
                      pill
                      className="px-3"
                    >
                      {studentRank.position.position} /{" "}
                      {studentRank.position.totalStudents}
                    </Badge>
                  </div>
                </Accordion.Header>
                <Accordion.Body className="p-0">
                  <PerformanceExamAssessment studentRank={studentRank} />
                </Accordion.Body>
              </Accordion.Item>
            );
          })}
        </Accordion>
      </Col>
    </Row>
  );
};

export default PerformanceAssessment;

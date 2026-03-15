import { Col, Row, Table } from "react-bootstrap";
import { StudentRank } from "../../../../model/Model";

interface Props {
  studentRank: StudentRank;
}
const PerformanceExamAssessment: React.FC<Props> = ({ studentRank }) => {
  return (
    <Row className="p-4 fs-14">
      <Col md={12}>
        {studentRank.rank.subjects.length > 0 && (
          <Table responsive striped>
            <thead className="bg-light small fw-bold fs-15">
              <tr>
                <th className="ps-4">Subject</th>
                <th>Score</th>
                <th>Grade</th>
                <th>Remarks</th>
              </tr>
            </thead>
            <tbody>
              {studentRank.rank.subjects.map((subject, index) => (
                <tr key={index}>
                  <td className="ps-4 fw-semibold small">
                    {subject.subject.name}
                  </td>
                  <td className="small">
                    {subject.marks}
                    {subject.maxScore > 0 && (
                      <span className="ms-1">/ {subject.maxScore}</span>
                    )}
                  </td>
                  <td className="fw-bold">{subject.grading.grade}</td>
                  <td className="text-muted extra-small italic">
                    {subject.grading.remark}
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        )}
        {studentRank.rank.subjects.length === 0 && (
          <div className="alert alert-danger">Missing subject assessment</div>
        )}
      </Col>
    </Row>
  );
};
export default PerformanceExamAssessment;

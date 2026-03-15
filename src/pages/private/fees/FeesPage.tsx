import { useEffect } from "react";
import { Col, Container, Row } from "react-bootstrap";
import SpinnerNew from "../../../common/components/SpinnerNew";
import { useAuth } from "../../../contexts/AuthContext";
import StudentFeeListItem from "./summary/StudentFeeListItem";
import StudentFeeListSummary from "./summary/StudentFeeListSummary";

const FeesPage = () => {
  const {
    students,
    fetchingStudents,
    setReFetchStudents,
    setReFetchGeneralSettings,
  } = useAuth();

  useEffect(() => {
    setReFetchStudents(true);
  }, []);

  useEffect(() => {
    setReFetchGeneralSettings(true);
  }, []);

  return (
    <Container className="mt-5 mb-5">
      {fetchingStudents && (
        <div className="text-center mt">
          <SpinnerNew thinner={true} />
        </div>
      )}
      {!fetchingStudents && students.length === 0 && (
        <Row>
          <Col md={12}>
            <div className="alert alert-danger">Students missing!</div>
          </Col>
        </Row>
      )}
      {!fetchingStudents && students.length > 0 && (
        <Row>
          <Col md={4} className="mb-3">
            <StudentFeeListSummary students={students} />
          </Col>
          {students.map((student, index) => (
            <Col key={index} md={4} className="mb-3">
              <StudentFeeListItem key={index} index={index} student={student} />
            </Col>
          ))}
        </Row>
      )}
    </Container>
  );
};
export default FeesPage;

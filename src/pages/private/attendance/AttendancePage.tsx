import { useCallback, useEffect, useState } from "react";
import { Col, Row } from "react-bootstrap";
import { toast } from "react-toastify";
import SideMenu from "../../../common/components/side-menu/SideMenu";
import SpinnerNew from "../../../common/components/SpinnerNew";
import { useAuth } from "../../../contexts/AuthContext";
import { ApiClient } from "../../../lib/ApiClient";
import { extractErrorMessage } from "../../../lib/Helpers";
import {
  AttendanceSummary,
  SIDE_MENU_PARENT_CLASS_NAMES,
  TOASTIFY_AUTO_CLOSE_TIMEOUT,
} from "../../../model/Model";
import { API_ROUTES } from "../../../utils/Routes";
import "./attendance.css";
import StudentAttendanceListItem from "./partials/StudentAttendanceListItem";
const apiClient = new ApiClient();

const AttendancePage = () => {
  const { setReFetchGeneralSettings } = useAuth();
  const [attendanceSummaries, setAttendanceSummaries] = useState<
    AttendanceSummary[]
  >([]);
  const [fetching, setFetching] = useState(false);

  const fetchAttendanceSummaries = useCallback(async () => {
    try {
      setFetching(true);

      //fetch data
      const listData = await apiClient.get<AttendanceSummary[]>({
        url: API_ROUTES.GUARDIAN.ATTENDANCE_SUMMARIES,
      });

      setAttendanceSummaries(listData);
    } catch (err) {
      const errorMessage = extractErrorMessage(err);
      toast.error(errorMessage || "Failed to fetch attendance summaries", {
        autoClose: TOASTIFY_AUTO_CLOSE_TIMEOUT,
      });
    } finally {
      setFetching(false);
    }
  }, []);

  useEffect(() => {
    fetchAttendanceSummaries();
  }, [fetchAttendanceSummaries]);

  useEffect(() => {
    setReFetchGeneralSettings(true);
  }, []);

  return (
    <Row>
      <Col
        md={3}
        className={`order-2 order-md-1 ${SIDE_MENU_PARENT_CLASS_NAMES}`}
      >
        <SideMenu />
      </Col>
      <Col md={9} className="order-1 order-md-2 pt-5 pe-lg-5">
        {fetching && (
          <div className="text-center mb-1">
            <SpinnerNew thinner={true} />
          </div>
        )}
        {!fetching && attendanceSummaries.length === 0 && (
          <Row>
            <Col md={12}>
              <div className="alert alert-danger">Attendance missing!</div>
            </Col>
          </Row>
        )}
        {!fetching && attendanceSummaries.length > 0 && (
          <Row className="attendance-list-container">
            {attendanceSummaries.map((attendanceSummary, index) => (
              <Col key={index} md={12} className="mb-3">
                <StudentAttendanceListItem
                  key={index}
                  index={index}
                  attendanceSummary={attendanceSummary}
                />
              </Col>
            ))}
          </Row>
        )}
      </Col>
    </Row>
  );
};
export default AttendancePage;

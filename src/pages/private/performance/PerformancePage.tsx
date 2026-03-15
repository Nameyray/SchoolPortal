import { useCallback, useEffect, useState } from "react";
import { Col, Row } from "react-bootstrap";
import { toast } from "react-toastify";
import SideMenu from "../../../common/components/side-menu/SideMenu";
import SpinnerNew from "../../../common/components/SpinnerNew";
import { useAuth } from "../../../contexts/AuthContext";
import { ApiClient } from "../../../lib/ApiClient";
import { extractErrorMessage } from "../../../lib/Helpers";
import {
  RankingReport,
  SIDE_MENU_PARENT_CLASS_NAMES,
  TOASTIFY_AUTO_CLOSE_TIMEOUT,
} from "../../../model/Model";
import { API_ROUTES } from "../../../utils/Routes";
import StudentPerformanceListItem from "./partials/StudentPerformanceListItem";
import "./performance.css";
const apiClient = new ApiClient();

const PerformancePage = () => {
  const { setReFetchGeneralSettings } = useAuth();
  const [rankingReports, setRankingReports] = useState<RankingReport[]>([]);
  const [fetching, setFetching] = useState(false);

  const fetchAttendanceSummaries = useCallback(async () => {
    try {
      setFetching(true);

      //fetch data
      const listData = await apiClient.get<RankingReport[]>({
        url: API_ROUTES.GUARDIAN.STUDENT_RANK_SUMMARIES,
      });

      setRankingReports(listData);
    } catch (err) {
      const errorMessage = extractErrorMessage(err);
      toast.error(errorMessage || "Failed to fetch ranking summaries", {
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
        {!fetching && rankingReports.length === 0 && (
          <Row>
            <Col md={12}>
              <div className="alert alert-danger">Rankings missing!</div>
            </Col>
          </Row>
        )}
        {!fetching && rankingReports.length > 0 && (
          <div className="performance-container shadow-sm ms-2 ms-lg-0">
            {rankingReports.map((rankingReport, index) => (
              <StudentPerformanceListItem
                key={index}
                index={index}
                rankingReport={rankingReport}
              />
            ))}
          </div>
        )}
      </Col>
    </Row>
  );
};
export default PerformancePage;

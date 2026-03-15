import {
  faArrowRightLong,
  faCalendarCheck,
  faChartLine,
  faMoneyBill,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Fragment, useCallback, useEffect, useState } from "react";
import { Col, Row } from "react-bootstrap";
import { Link } from "react-router-dom";
import SideMenu from "../../../common/components/side-menu/SideMenu";
import SpinnerNew from "../../../common/components/SpinnerNew";
import { useAuth } from "../../../contexts/AuthContext";
import { ApiClient } from "../../../lib/ApiClient";
import { extractErrorMessage, formatNumber } from "../../../lib/Helpers";
import {
  GuardianDashboardReport,
  SIDE_MENU_PARENT_CLASS_NAMES,
} from "../../../model/Model";
import { API_ROUTES, APP_ROUTES } from "../../../utils/Routes";
import "./dashboard.css";
import StudentDashboardCard from "./partials/StudentDashboardCard";
import SummaryDashboardStat from "./partials/SummaryDashboardStat";
const apiClient = new ApiClient();
const currency = import.meta.env.VITE_APP_CURRENCY;

const Dashboard = () => {
  const { setReFetchGeneralSettings } = useAuth();
  const [guardianDashboardReport, setGuardianDashboardReport] =
    useState<GuardianDashboardReport>();
  const [fetching, setFetching] = useState(false);

  const fetchDashboardReport = useCallback(async () => {
    try {
      setFetching(true);
      //fetch data
      const dashboardPayload = await apiClient.get<GuardianDashboardReport>({
        url: API_ROUTES.GUARDIAN.REPORT,
      });

      setGuardianDashboardReport(dashboardPayload);
    } catch (err) {
      extractErrorMessage(err);
      setGuardianDashboardReport(undefined);
    } finally {
      setFetching(false);
    }
  }, []);

  useEffect(() => {
    fetchDashboardReport();
  }, [fetchDashboardReport]);

  useEffect(() => {
    setReFetchGeneralSettings(true);
  }, []);

  return (
    <Row className=" fs-13">
      <Col
        md={3}
        className={`order-2 order-md-1 ${SIDE_MENU_PARENT_CLASS_NAMES}`}
      >
        <SideMenu />
      </Col>
      <Col md={9} className="order-1 order-md-2 pt-5 pe-3 pe-lg-3 ps-4 ps-lg-0">
        {fetching && (
          <div className="text-center mb-1">
            <SpinnerNew thinner={true} />
          </div>
        )}
        {!fetching && !guardianDashboardReport && (
          <Row>
            <Col md={12}>
              <div className="alert alert-danger">Dashboard data missing!</div>
            </Col>
          </Row>
        )}
        <div className="dashboard-container">
          {!fetching && guardianDashboardReport && (
            <Fragment>
              <Row>
                {guardianDashboardReport.students.map((student, index) => (
                  <Col key={index} md={6} className="mb-3">
                    <StudentDashboardCard
                      key={index}
                      index={index}
                      student={student}
                    />
                  </Col>
                ))}
              </Row>
              <Row>
                <Col md={4}>
                  <SummaryDashboardStat
                    classNames="attendance-icon"
                    value={
                      guardianDashboardReport.presentAttendancePercentage
                        ? `${guardianDashboardReport.presentAttendancePercentage}%`
                        : "-"
                    }
                    title="Average Attendance"
                    icon={faCalendarCheck}
                    btn={
                      <Link to={APP_ROUTES.PRIVATE.ATTENDANCE}>
                        View Attendance
                        <FontAwesomeIcon
                          icon={faArrowRightLong}
                          className="ms-1"
                        />
                      </Link>
                    }
                  />
                </Col>
                <Col md={4}>
                  <SummaryDashboardStat
                    classNames="performance-icon"
                    value={
                      guardianDashboardReport.averagePerformancePercentage
                        ? `${guardianDashboardReport.averagePerformancePercentage}%`
                        : "-"
                    }
                    title="Average Performance"
                    icon={faChartLine}
                    btn={
                      <Link to={APP_ROUTES.PRIVATE.PERFORMANCE}>
                        View Performance
                        <FontAwesomeIcon
                          icon={faArrowRightLong}
                          className="ms-1"
                        />
                      </Link>
                    }
                  />
                </Col>
                <Col md={4}>
                  <SummaryDashboardStat
                    classNames="fee-icon"
                    value={`${currency} ${guardianDashboardReport.pendingFees ? formatNumber(guardianDashboardReport.pendingFees) : 0}`}
                    title="Total Fees Due"
                    icon={faMoneyBill}
                    btn={
                      <Link to={APP_ROUTES.PRIVATE.FEES}>
                        View Fees
                        <FontAwesomeIcon
                          icon={faArrowRightLong}
                          className="ms-1"
                        />
                      </Link>
                    }
                  />
                </Col>
              </Row>
            </Fragment>
          )}
        </div>
      </Col>
    </Row>
  );
};
export default Dashboard;

import { Fragment, useEffect } from "react";
import { useParams } from "react-router-dom";
import StickyComponent from "../../../common/components/StickyComponent";
import { useAuth } from "../../../contexts/AuthContext";
import { useFees } from "../../../contexts/FeesContext";
import FeesAcademicYearFilter from "./partials/FeesAcademicYearFilter";
import FeesStateManager from "./partials/FeesStateManager";
import FeesStudentDetails from "./partials/FeesStudentDetails";
import FeeSummaryView from "./summary/FeeSummaryView";

const SingleFeesPage = () => {
  const { admissionNumber } = useParams();
  const { setReFetchGeneralSettings } = useAuth();
  const { student, setAdmissionNumber } = useFees();

  useEffect(() => {
    if (admissionNumber) {
      setAdmissionNumber(parseInt(admissionNumber));
    }
  }, [admissionNumber]);

  useEffect(() => {
    setReFetchGeneralSettings(true);
  }, []);

  return (
    <div className="fs-12">
      <FeesStateManager />
      {student && (
        <Fragment>
          <StickyComponent>
            <FeesStudentDetails />
            <hr className="m-0 p-0 border-light-grey" />
            <FeesAcademicYearFilter />
          </StickyComponent>
          <FeeSummaryView />
        </Fragment>
      )}
    </div>
  );
};
export default SingleFeesPage;

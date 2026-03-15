import {
  faContactCard,
  faEnvelope,
  faMoneyBills,
  faPhoneSquare,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Card, CardBody, CardHeader, Table } from "react-bootstrap";
import { Link } from "react-router-dom";
import { GeneralSettings } from "../../../model/Model";
import { APP_ROUTES } from "../../../utils/Routes";

interface Props {
  settings: GeneralSettings;
}
const GeneralSettingsCard: React.FC<Props> = ({ settings }) => {
  return (
    <Card className="shadow-sm border-0 border-radius-12 custom-box-shadow mt-3 fs-15">
      <CardHeader className="bg-light border-0 fw-bold">
        <FontAwesomeIcon icon={faContactCard} className="text-success" />
        <span> Need Help ?</span>
      </CardHeader>
      <CardBody>
        <Table className="fs-13">
          <tbody>
            {settings.institutionContactPhoneNumber && (
              <tr>
                <td>
                  <FontAwesomeIcon
                    icon={faPhoneSquare}
                    className="text-danger"
                  />
                  <span className="ms-1 text-muted">General:</span>
                  <span className="ms-1 fw-bold">
                    {settings.institutionContactPhoneNumber}
                  </span>
                </td>
              </tr>
            )}
            {settings.institutionAccountsPhoneNumber && (
              <tr>
                <td>
                  <FontAwesomeIcon
                    icon={faMoneyBills}
                    className="text-success"
                  />
                  <span className="ms-1 text-muted">Accounts:</span>
                  <span className="ms-1 fw-bold">
                    {settings.institutionAccountsPhoneNumber}
                  </span>
                </td>
              </tr>
            )}
            {settings.institutionEmailAddress && (
              <tr>
                <td>
                  <FontAwesomeIcon icon={faEnvelope} className="text-info" />
                  <span className="ms-1 text-muted">Email:</span>
                  <span className="ms-1 fw-bold">
                    {settings.institutionEmailAddress}
                  </span>
                </td>
              </tr>
            )}
          </tbody>
        </Table>
        {settings.institutionPhysicalAddress && (
          <p className="text-muted">{settings.institutionPhysicalAddress}</p>
        )}
        <Link to={APP_ROUTES.AUTH.LOGOUT} className="btn btn-sm btn-success">
          Logout
        </Link>
      </CardBody>
    </Card>
  );
};
export default GeneralSettingsCard;

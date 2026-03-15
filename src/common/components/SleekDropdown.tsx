import { faDownload, faEye, faTrash } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Dropdown } from "react-bootstrap";

const SleekDropdown = () => {
  return (
    <Dropdown align="end" className="sleek-dropdown ">
      {/* The 'as' prop with a custom div/button removes the default 
         Bootstrap 'btn-primary' styling and the arrow.
      */}
      {/* <Dropdown.Toggle as="div" className="cursor-pointer p-2 no-caret">
        Actions
      </Dropdown.Toggle> */}
      <Dropdown.Toggle className="cursor-pointer p-2 no-caret btn-dark">
        Actions
      </Dropdown.Toggle>

      <Dropdown.Menu className="shadow-sm border-0 mt-2">
        <Dropdown.Header className="extra-small fw-bold text-uppercase">
          Actions
        </Dropdown.Header>
        <Dropdown.Item href="#/view" className="py-2">
          <FontAwesomeIcon icon={faEye} className="me-2 text-primary" /> View
          Details
        </Dropdown.Item>
        <Dropdown.Item href="#/download" className="py-2">
          <FontAwesomeIcon icon={faDownload} className="me-2 text-success" />{" "}
          Download PDF
        </Dropdown.Item>
        <Dropdown.Divider />
        <Dropdown.Item href="#/delete" className="py-2 text-danger">
          <FontAwesomeIcon icon={faTrash} className="me-2" /> Delete Record
        </Dropdown.Item>
      </Dropdown.Menu>
    </Dropdown>
  );
};
export default SleekDropdown;

import { Button, Modal } from "react-bootstrap";
import { GeneralSettings } from "../../model/Model";

interface Props {
  generalSettings: GeneralSettings;
  show: boolean;
  setShow: (status: boolean) => void;
}
const PaymentInstructionsModal: React.FC<Props> = ({
  generalSettings,
  show,
  setShow,
}) => {
  return (
    <Modal
      show={show}
      onHide={() => setShow(false)}
      backdrop={true}
      keyboard={true}
      centered
    >
      <Modal.Header closeButton>
        <Modal.Title>Payment Instructions</Modal.Title>
      </Modal.Header>

      <Modal.Body>
        <div
          dangerouslySetInnerHTML={{
            __html:
              generalSettings.paymentInstructions ||
              `<div class="alert alert-danger">Missing payment instructions</div>`,
          }}
        ></div>
      </Modal.Body>

      <Modal.Footer>
        <Button variant="secondary" onClick={() => setShow(false)}>
          Close
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default PaymentInstructionsModal;

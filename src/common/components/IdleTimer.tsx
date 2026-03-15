import { Fragment, useCallback, useEffect, useState } from "react";
import { Button, Modal } from "react-bootstrap";
import { useIdleTimer } from "react-idle-timer";
import { useNavigate } from "react-router-dom";
import { APP_ROUTES } from "../../utils/Routes";

const timeout = parseInt(import.meta.env.VITE_APP_IDLE_TIMEOUT_MS);
const promptBeforeIdle = parseInt(
  import.meta.env.VITE_APP_IDLE_PROMPT_BEFORE_TIMEOUT_MS
);

interface IdleTimerProps {
  children?: React.ReactNode;
}

const IdleTimer: React.FC<IdleTimerProps> = ({ children }) => {
  const navigate = useNavigate();
  const [remaining, setRemaining] = useState(0);
  const [showModal, setShowModal] = useState(false);

  const onPrompt = () => {
    setShowModal(true);
  };

  const onIdle = () => {
    setShowModal(false);
    setRemaining(0);
    navigate(APP_ROUTES.AUTH.LOGOUT);
  };

  const onActive = () => {
    setShowModal(false);
    setRemaining(0);
  };

  const { getRemainingTime, isPrompted, activate } = useIdleTimer({
    timeout,
    promptBeforeIdle,
    onPrompt,
    onIdle,
    onActive,
  });

  const handleStillHere = useCallback(() => {
    setShowModal(false);
    activate();
  }, [activate]);

  useEffect(() => {
    const interval = setInterval(() => {
      if (isPrompted()) {
        setRemaining(Math.ceil(getRemainingTime() / 1000));
      }
    }, 1000);
    return () => {
      clearInterval(interval);
    };
  }, [getRemainingTime, isPrompted]);

  return (
    <Fragment>
      {children}
      <Modal show={showModal} centered backdrop="static" keyboard={false}>
        <Modal.Body className="text-center">
          <i
            className="fas fa-bell fa-beat"
            style={{ color: "#f7b84b", fontSize: "130px" }}
          ></i>
          <div className="mt-4 pt-4">
            <h4>
              Logging you out in{" "}
              <strong>
                <code>{remaining}</code> seconds
              </strong>
            </h4>
            <p className="text-muted">You will lose any unsaved data!</p>
            <Button variant="warning" onClick={handleStillHere}>
              Im Still Here
            </Button>
          </div>
        </Modal.Body>
      </Modal>
    </Fragment>
  );
};

export default IdleTimer;

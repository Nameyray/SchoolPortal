import { Fragment, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import LocalStorageUtil from "../../lib/LocalStorageUtil";
import { LOCAL_STORAGE_SESSION_KEY } from "../../model/Model";
import { APP_ROUTES } from "../../utils/Routes";

const Logout = () => {
  const navigate = useNavigate();
  useEffect(() => {
    LocalStorageUtil.removeItem(LOCAL_STORAGE_SESSION_KEY);
    navigate(APP_ROUTES.AUTH.LOGIN);
  }, []);

  return <Fragment></Fragment>;
};
export default Logout;

import { Fragment } from "react";
import { useAuth } from "../../../contexts/AuthContext";
import { getLoginResponse, toTitleCase } from "../../../lib/Helpers";
import ProfileCard from "../ProfileCard";
import GeneralSettingsCard from "./GeneralSettingsCard";

const SideMenu = () => {
  const { generalSettings } = useAuth();
  const loginPayload = getLoginResponse();

  return (
    <Fragment>
      <ProfileCard
        name={
          loginPayload
            ? toTitleCase(
                `${loginPayload.firstName} ${loginPayload.otherNames}`
              )
            : "-"
        }
        subtitle={loginPayload ? toTitleCase(loginPayload.role) : "-"}
      />
      {generalSettings && <GeneralSettingsCard settings={generalSettings} />}
    </Fragment>
  );
};
export default SideMenu;

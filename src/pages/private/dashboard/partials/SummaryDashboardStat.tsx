import { IconDefinition } from "@fortawesome/fontawesome-svg-core";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { ReactNode } from "react";

interface Props {
  value: string;
  title: string;
  icon: IconDefinition;
  btn?: ReactNode;
  classNames?: string;
}
const SummaryDashboardStat: React.FC<Props> = ({
  value,
  title,
  icon,
  btn,
  classNames,
}) => {
  return (
    <div className="stat-box">
      <div className={`stat-icon ${classNames}`}>
        <FontAwesomeIcon icon={icon} />
      </div>
      <div>
        <h3 className="mb-1 fw-bold">{value}</h3>
        <p className="text-muted mb-0">{title}</p>
        {btn}
      </div>
    </div>
  );
};
export default SummaryDashboardStat;

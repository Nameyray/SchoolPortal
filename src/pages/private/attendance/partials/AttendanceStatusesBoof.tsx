import {
  AttendanceStatus,
  AttendanceStatusLabelCssClassName,
  AttendanceStatusTitle,
} from "../../../../model/Model";

const AttendanceStatusesBoof = () => {
  return (
    <div className="attendance-container">
      <div className="d-flex gap-4 justify-content-center align-items-center overflow-auto ps-3 pe-3">
        {Object.values(AttendanceStatus).map((status, index) => (
          <div key={index} className="small">
            <span
              className={`day-box ${AttendanceStatusLabelCssClassName[status]}`}
            ></span>{" "}
            {AttendanceStatusTitle[status]}
          </div>
        ))}
      </div>
    </div>
  );
};
export default AttendanceStatusesBoof;

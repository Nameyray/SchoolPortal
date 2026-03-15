import { useEffect, useMemo } from "react";
import Select from "react-select";
import { useAttendance } from "../../../../contexts/AttendanceContext";
import { customSelectStyles, studentFullNames } from "../../../../lib/Helpers";
import {
  AcademicYear,
  SystemWideSelectStringWithExtras,
} from "../../../../model/Model";

const AttendanceAcademicYearFilter = () => {
  const { student, academicYears, filterPayload, setFilterPayload } =
    useAttendance();

  const parsedStudentFullNames = useMemo(
    () => (student ? studentFullNames(student) : undefined),
    [student],
  );

  //academic year
  const academicYearsSelect: SystemWideSelectStringWithExtras<AcademicYear>[] =
    useMemo(() => {
      if (!academicYears || academicYears.length <= 0) return [];

      return [
        ...academicYears.map((item) => ({
          value: item.id,
          label: item.title,
          extras: item,
        })),
      ];
    }, [academicYears]);

  useEffect(() => {
    if (academicYearsSelect.length === 0) return;

    const currentAcademicYear = academicYearsSelect.find(
      (item) =>
        item.extras &&
        item.extras.current &&
        item.extras.id &&
        item.extras.id.trim().length > 0,
    );
    if (!currentAcademicYear) return;

    setFilterPayload({
      ...filterPayload,
      academicYear: currentAcademicYear,
    });
  }, [academicYearsSelect]);

  return (
    <div className="container">
      <div className="d-flex flex-column flex-lg-row justify-content-lg-between align-items-lg-center mb-4 pb-3 pb-lg-0">
        <div>
          <h4 className="fw-bold mb-0">Attendance History</h4>
          <p className="text-muted">
            Tracking{" "}
            {parsedStudentFullNames
              ? parsedStudentFullNames
                  .charAt(parsedStudentFullNames.length - 1)
                  .toLocaleLowerCase() !== "s"
                ? `${parsedStudentFullNames}'s`
                : parsedStudentFullNames
              : ""}{" "}
            presence across streams
          </p>
        </div>
        <div className="d-flex gap-2">
          <Select
            options={academicYearsSelect}
            value={filterPayload.academicYear}
            onChange={(option) => {
              const opt =
                option as SystemWideSelectStringWithExtras<AcademicYear>;
              setFilterPayload({
                ...filterPayload,
                academicYear: opt,
              });
            }}
            styles={customSelectStyles}
          />
          {/* <button className="btn btn-outline-success btn-sm">
            <i className="fas fa-download me-1"></i> Report
          </button> */}
        </div>
      </div>
    </div>
  );
};
export default AttendanceAcademicYearFilter;

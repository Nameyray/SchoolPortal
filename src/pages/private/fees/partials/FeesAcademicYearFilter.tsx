import { faWallet } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useEffect, useMemo } from "react";
import Select from "react-select";
import { useFees } from "../../../../contexts/FeesContext";
import {
  customSelectStyles,
  schoolTermAsSelect,
} from "../../../../lib/Helpers";
import {
  AcademicYear,
  SystemWideSelectString,
  SystemWideSelectStringWithExtras,
} from "../../../../model/Model";

const FeesAcademicYearFilter = () => {
  const { academicYears, filterPayload, setFilterPayload } = useFees();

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

  const schoolTermsSelect: SystemWideSelectString[] = useMemo(() => {
    if (!filterPayload || !filterPayload.academicYear) return [];

    const schoolTerms = filterPayload.academicYear.extras.schoolTerms;
    if (!schoolTerms || schoolTerms === null || schoolTerms.length === 0)
      return [];

    return schoolTerms.map((item) => schoolTermAsSelect(item));
  }, [filterPayload]);

  useEffect(() => {
    if (academicYearsSelect.length === 0) return;

    const currentAcademicYear = academicYearsSelect.find(
      (item) =>
        item.extras &&
        item.extras.current &&
        item.extras.id &&
        item.extras.id.trim().length > 0
    );
    if (!currentAcademicYear) return;

    setFilterPayload({
      ...filterPayload,
      academicYear: currentAcademicYear,
      schoolTerm:
        currentAcademicYear.extras.schoolTerms &&
        currentAcademicYear.extras.schoolTerms.length > 0
          ? schoolTermAsSelect(
              currentAcademicYear.extras.schoolTerms[
                currentAcademicYear.extras.schoolTerms.length - 1
              ]
            )
          : null,
    });
  }, [academicYearsSelect]);

  return (
    <div className="container">
      <div className="pt-3 pb-1">
        <div className="d-flex flex-column flex-lg-row">
          <div className="flex-grow-1">
            <h6 className="fw-bold mb-0 text-success">
              <FontAwesomeIcon icon={faWallet} />
              Fees Statement
            </h6>
          </div>
          <div className="flex-shrink-1">
            <div className="d-flex flex-column flex-lg-row">
              <div className="m-1 me-3">
                <label className="fs-12 text-muted fw-bold">
                  ACADEMIC YEAR
                </label>
                <Select
                  options={academicYearsSelect}
                  value={filterPayload.academicYear}
                  onChange={(option) => {
                    const opt =
                      option as SystemWideSelectStringWithExtras<AcademicYear>;
                    setFilterPayload({
                      ...filterPayload,
                      academicYear: opt,
                      schoolTerm:
                        opt.extras.schoolTerms &&
                        opt.extras.schoolTerms.length > 0
                          ? schoolTermAsSelect(
                              opt.extras.schoolTerms[
                                opt.extras.schoolTerms.length - 1
                              ]
                            )
                          : null,
                    });
                  }}
                  styles={customSelectStyles}
                />
              </div>
              {schoolTermsSelect.length > 0 && (
                <div>
                  <label className="fs-12 text-muted fw-bold">
                    SCHOOL TERM
                  </label>
                  <div className="form-group">
                    {schoolTermsSelect.map((term, index) => (
                      <button
                        key={index}
                        className={`btn me-1 ${
                          filterPayload.schoolTerm &&
                          filterPayload.schoolTerm.value === term.value
                            ? "btn-success"
                            : "btn-light"
                        }`}
                        onClick={() =>
                          setFilterPayload({
                            ...filterPayload,
                            schoolTerm: term,
                          })
                        }
                      >
                        {term.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default FeesAcademicYearFilter;

import { Fragment, useEffect, useMemo, useState } from "react";
import { Image, Table } from "react-bootstrap";
import profileAvatar from "../../../../assets/images/profile/guardian-profile.webp";
import SpinnerNew from "../../../../common/components/SpinnerNew";
import { useAuth } from "../../../../contexts/AuthContext";
import {
  dateStringToFormattedDate,
  studentFullNames,
  studentSchoolClassLabel,
  toTitleCase,
} from "../../../../lib/Helpers";
import { readFile } from "../../../../lib/Utils";
import {
  GENERIC_HUMAN_READABLE_DATE,
  Student,
  ViewType,
  ViewTypeButtonTitle,
} from "../../../../model/Model";
import { API_ROUTES } from "../../../../utils/Routes";
// const apiClient = new ApiClient();

interface Props {
  viewType?: ViewType;
  onChange?: (student: Student) => void;
}

const StudentList: React.FC<Props> = ({ viewType, onChange }) => {
  const { students, fetchingStudents, setReFetchStudents } = useAuth();
  const [studentImages, setStudentImages] = useState<Record<number, File>>({});

  const showGrade = useMemo(
    () => ViewType.PERFORMANCE !== viewType,
    [viewType]
  );
  const showGender = useMemo(
    () => ViewType.PERFORMANCE !== viewType,
    [viewType]
  );

  useEffect(() => {
    const loadStudentImages = async () => {
      if (!students || students.length === 0) return;

      try {
        // Fetch all images concurrently
        const imagePromises = students.map(async (record, index) => {
          if (record.studentImage?.fileId) {
            try {
              const fetchedImage = await readFile({
                url: `${API_ROUTES.VIEW_FILE}/${record.studentImage.fileId}`,
                fileName: record.studentImage.fileName || "",
              });
              return {
                admissionNo: record.admissionNumber,
                file: fetchedImage,
              };
            } catch (err) {
              console.warn(`Error loading image for record ${index}`, err);
              return { admissionNo: record.admissionNumber, file: null };
            }
          } else {
            return { admissionNo: record.admissionNumber, file: null };
          }
        });

        const results = await Promise.all(imagePromises);

        // Convert results to Record<number, File | null>
        const imageMap: Record<number, File> = {};
        results.forEach(({ admissionNo, file }) => {
          if (file !== null) {
            imageMap[admissionNo] = file;
          }
        });

        setStudentImages(imageMap);
      } catch (err) {
        console.error("Error loading student images:", err);
      }
    };

    loadStudentImages();
  }, [students]);

  useEffect(() => {
    setReFetchStudents(true);
  }, []);

  return (
    <Table responsive className="text-capitalize">
      <thead>
        <tr>
          {!viewType && <th></th>}
          <th>Adm. No</th>
          <th>Full Names</th>
          {showGender && <th>Gender</th>}
          <th>Admission Date</th>
          {showGrade && <th>Grade</th>}
          {viewType && <th>Actions</th>}
        </tr>
      </thead>
      <tbody>
        {fetchingStudents && (
          <tr>
            <td colSpan={7} className="text-center">
              <SpinnerNew thinner={true} />
            </td>
          </tr>
        )}
        {!fetchingStudents && students.length === 0 && (
          <tr>
            <td colSpan={7} className="text-center">
              Missing students
            </td>
          </tr>
        )}
        {!fetchingStudents &&
          students.length > 0 &&
          students.map((student, index) => {
            const classAssignment =
              student.classAssignments && student.classAssignments.length > 0
                ? student.classAssignments.find((item) => item.current)
                : undefined;
            return (
              <tr key={index}>
                {!viewType && (
                  <td width={50}>
                    <Image
                      src={
                        studentImages && studentImages[student.admissionNumber]
                          ? URL.createObjectURL(
                              studentImages[student.admissionNumber]
                            )
                          : profileAvatar
                      }
                      roundedCircle
                      style={{ width: 24 }}
                    />
                  </td>
                )}
                <td width={90}>{student.admissionNumber}</td>
                <td>{toTitleCase(studentFullNames(student))}</td>
                {showGender && <td>{student.gender.name}</td>}
                <td>
                  <ul className="list-unstyled m-0 p-0">
                    <li>
                      {dateStringToFormattedDate(
                        student.admissionDate,
                        GENERIC_HUMAN_READABLE_DATE
                      )}
                    </li>
                    <li className="pt-1">
                      {student.graduated && (
                        <Fragment>
                          <span className="badge badge-success">
                            Graduate
                            {student.graduationDate && (
                              <Fragment>
                                :{" "}
                                {dateStringToFormattedDate(
                                  student.graduationDate,
                                  GENERIC_HUMAN_READABLE_DATE
                                )}
                              </Fragment>
                            )}
                          </span>
                        </Fragment>
                      )}
                    </li>
                  </ul>
                </td>
                {showGrade && (
                  <td className="text-uppercase">
                    {classAssignment && classAssignment.schoolClass
                      ? studentSchoolClassLabel(classAssignment)
                      : "-"}
                  </td>
                )}
                {viewType && (
                  <td>
                    <button
                      className="btn btn-light active"
                      onClick={() => {
                        if (onChange) {
                          onChange(student);
                        }
                      }}
                    >
                      {ViewTypeButtonTitle[viewType]}
                    </button>
                  </td>
                )}
              </tr>
            );
          })}
      </tbody>
    </Table>
  );
};
export default StudentList;

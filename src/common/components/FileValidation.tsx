import { Fragment, useEffect } from "react";
import { useParams } from "react-router-dom";
import { readFileAndOpen } from "../../lib/Utils";
import { FileMimeType } from "../../model/Model";
import { API_ROUTES } from "../../utils/Routes";

const FileValidation = () => {
  const { fileId } = useParams();
  useEffect(() => {
    if (fileId) {
      readFileAndOpen({
        mimeType: FileMimeType.PDF,
        url: `${API_ROUTES.FILE_VALIDATION}?fileId=${fileId}`,
        fileName: fileId,
      });
    }
  }, [fileId]);
  return <Fragment></Fragment>;
};
export default FileValidation;

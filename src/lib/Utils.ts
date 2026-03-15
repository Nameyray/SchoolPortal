import { AxiosRequestConfig } from "axios";
import { FileMimeType, RequestCustomConfig } from "../model/Model";
import { ApiClient } from "./ApiClient";
const apiClient = new ApiClient();

export const readFileAndOpenOriginal = async ({
  url,
  mimeType,
  newBrowser = true,
}: {
  url: string;
  mimeType: FileMimeType;
  newBrowser?: boolean;
}) => {
  try {
    const fileData = await apiClient.readFile({ url });
    // Create a Blob with the correct MIME type
    const blob = new Blob([fileData], { type: mimeType.toString() });

    const fileURL = URL.createObjectURL(blob);
    window.open(fileURL, newBrowser ? "_blank" : "_self");
  } catch (e) {
    console.error("Error reading & opening file", e);
  }
};

export const readFileAndOpen = async ({
  url,
  mimeType,
  fileName = "downloaded-file",
  config,
}: {
  url: string;
  mimeType: FileMimeType;
  fileName?: string;
  config?: AxiosRequestConfig;
}) => {
  try {
    const fileData = await apiClient.readFile({ url, config });
    const blob = new Blob([fileData], { type: mimeType.toString() });

    const fileURL = URL.createObjectURL(blob);

    // Create a temporary anchor element
    const link = document.createElement("a");
    link.href = fileURL;
    link.download = fileName; // Suggested filename for download
    document.body.appendChild(link);
    link.click();

    // Clean up
    document.body.removeChild(link);
    URL.revokeObjectURL(fileURL);
  } catch (e) {
    console.error("Error reading & downloading file", e);
  }
};

export const readFileAndOpenV2 = async ({
  url,
  mimeType,
  config,
}: {
  url: string;
  mimeType: FileMimeType;
  fileName: string;
  config?: AxiosRequestConfig;
}) => {
  try {
    const fileData = await apiClient.readFile({ url, config });
    const blob = new Blob([fileData], { type: mimeType.toString() });

    const fileURL = URL.createObjectURL(blob);

    window.open(fileURL, "_blank"); // 🔥 OPEN instead of download
  } catch (e) {
    console.error("Error opening file", e);
  }
};

export const readFileAndDownload = async ({
  url,
  mimeType,
  fileName = "downloaded-file",
  config,
}: {
  url: string;
  mimeType: FileMimeType;
  fileName: string;
  config?: AxiosRequestConfig;
}) => {
  try {
    const fileData = await apiClient.readFile({ url, config });
    const blob = new Blob([fileData], { type: mimeType.toString() });

    downloadFile({ fileName, blob });
  } catch (e) {
    console.error("Error reading & downloading file", e);
  }
};

export const readFileAndDownloadAsPost = async <D>({
  url,
  data,
  config,
  mimeType,
  fileName = "downloaded-file",
}: {
  url: string;
  config?: RequestCustomConfig;
  data?: D;
  mimeType: FileMimeType;
  fileName: string;
}) => {
  try {
    const fileData = await apiClient.readFileAsPost<Blob, D>({
      url,
      data,
      config,
    });
    const blob = new Blob([fileData], { type: mimeType.toString() });

    downloadFile({ fileName, blob });
  } catch (e) {
    console.error("Error reading & downloading file", e);
  }
};

export const downloadFile = async ({
  fileName = "downloaded-file",
  blob,
}: {
  fileName: string;
  blob: Blob;
}) => {
  try {
    const fileURL = URL.createObjectURL(blob);

    // Create a temporary anchor element
    const link = document.createElement("a");
    link.href = fileURL;
    link.download = fileName; // Suggested filename for download
    document.body.appendChild(link);
    link.click();

    // Clean up
    document.body.removeChild(link);
    URL.revokeObjectURL(fileURL);
  } catch (e) {
    console.error("Error reading & downloading file", e);
  }
};

export const readFile = async ({
  url,
  fileName,
}: {
  url: string;
  fileName: string;
}) => {
  try {
    const fileData = await apiClient.readFile({ url });
    return new File([fileData], fileName, { type: fileData.type });
  } catch (e) {
    console.error("Error reading file", e);
    return null;
  }
};

export const readFileAndPrintDialogue = async ({
  url,
  mimeType,
  config,
}: {
  url: string;
  mimeType: FileMimeType;
  config?: AxiosRequestConfig;
}) => {
  try {
    const fileData = await apiClient.readFile({ url, config });
    const blob = new Blob([fileData], { type: mimeType.toString() });

    const fileURL = URL.createObjectURL(blob);

    const printWindow = window.open(fileURL, "_blank");

    if (printWindow) {
      printWindow.onload = function () {
        printWindow.focus();
        printWindow.print();
      };
    } else {
      alert("Pop-up blocked. Please allow popups for this site.");
    }
  } catch (e) {
    console.error("Error reading & downloading file", e);
  }
};

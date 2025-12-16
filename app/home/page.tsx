"use client"; // This component must be a client component

import { upload } from "@imagekit/next";
import { useState } from "react";
import axios from "axios";
import { useToast } from "@/contexts/ToastContext";

interface FileUploadProps {
  onSuccess: (response: unknown) => void;
  onProgress?: (progress: number) => void;
  fileType?: "image" | "video";
}

const FileUpload = (props: FileUploadProps): React.ReactNode => {
  const { showToast } = useToast();
  const { onSuccess, onProgress, fileType } = props;
  const [uploading, setUploading] = useState(false);

  const validateFile = (file: File): boolean => {
    if (
      (fileType === "video" && !file.type.startsWith("video/")) ||
      fileType === "image"
    ) {
      showToast("Please upload a valid video file", "info");
      return false;
    }
    if (file.size > 5 * 1024 * 1024) {
      showToast("Please upload a video file under 5 MB.", "info");
      return false;
    }
    return true;
  };

  const handleFileChange = async (
    e: React.ChangeEvent<HTMLInputElement>
  ): Promise<void> => {
    const file = e.target.files;
    if (file && file?.length > 1) {
      showToast("Please upload only one file", "info");
      return;
    }

    if (!file || !validateFile(file[0])) {
      return;
    }
    setUploading(true);
    try {
      const authResponse = await axios.get("/api/auth/imagekit-auth");
      const auth = authResponse.data;
      const uploadResponse = await upload({
        file: file[0],
        fileName: file[0].name,
        publicKey: process.env.NEXT_PUBLIC_IMAGEKIT_PUBLIC_KEY!,
        signature: auth.signature,
        expire: auth.expire,
        token: auth.token,
        onProgress: (event) => {
          if (event.lengthComputable && onProgress) {
            onProgress(Math.round((event.loaded / event.total) * 100));
          }
        },
      });
      onSuccess(uploadResponse);
    } catch (error) {
      showToast("Failed to upload file", "error");
    } finally {
      setUploading(false);
    }
  };

  return (
    <>
      <input
        type="file"
        accept={"video/*"}
        onChange={handleFileChange}
        disabled={uploading}
      />
    </>
  );
};

export default FileUpload;

import { useEffect, useRef, useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import { CheckCircle2, FileText, FileUp, UploadCloud, X } from "lucide-react";

import UploadProgress from "./UploadProgress";

const MAX_FILE_SIZE = 10 * 1024 * 1024;
const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

const UploadCard = ({ onToast }) => {
  const inputRef = useRef(null);
  const [file, setFile] = useState(null);
  const [dragActive, setDragActive] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [isComplete, setIsComplete] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!isComplete) return;

    const timeoutId = setTimeout(() => {
      setFile(null);
      setProgress(0);
      setIsComplete(false);
      if (inputRef.current) inputRef.current.value = "";
    }, 2500);

    return () => clearTimeout(timeoutId);
  }, [isComplete]);

  const showToast = (type, message) => {
    onToast?.({ type, message });
  };

  const validateFile = (selectedFile) => {
    if (!selectedFile) return false;

    if (selectedFile.type !== "application/pdf") {
      showToast("error", "Only PDF files are allowed.");
      return false;
    }

    if (selectedFile.size > MAX_FILE_SIZE) {
      showToast("error", "PDF must be smaller than 10MB.");
      return false;
    }

    return true;
  };

  const handleFile = (selectedFile) => {
    setIsComplete(false);
    setProgress(0);

    if (!validateFile(selectedFile)) {
      setFile(null);
      if (inputRef.current) inputRef.current.value = "";
      return;
    }

    setFile(selectedFile);
  };

  const handleDrop = (event) => {
    event.preventDefault();
    setDragActive(false);
    handleFile(event.dataTransfer.files?.[0]);
  };

  const uploadPdf = async () => {
    if (!file) {
      showToast("error", "Please choose a PDF file first.");
      return;
    }

    const formData = new FormData();
    formData.append("pdf", file);
    setIsUploading(true);
    setIsComplete(false);
    setProgress(0);

    try {
      await axios.post(`${API_BASE_URL}/api/upload-pdf`, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
        onUploadProgress: (progressEvent) => {
          if (!progressEvent.total) return;
          const percent = Math.round(
            (progressEvent.loaded * 100) / progressEvent.total,
          );
          setProgress(percent);
        },
      });

      setProgress(100);
      setIsComplete(true);
      showToast("success", "PDF uploaded successfully.");
    } catch (error) {
      const message =
        error.response?.data?.message || "Upload failed. Please try again.";
      showToast("error", message);
      setProgress(0);
    } finally {
      setIsUploading(false);
    }
  };

  const removeFile = () => {
    setFile(null);
    setProgress(0);
    setIsComplete(false);
    if (inputRef.current) inputRef.current.value = "";
  };

  return (
    <motion.article
      whileHover={{ y: -8, scale: 1.01 }}
      className="rounded-3xl border border-blue-100 bg-white/90 p-5 shadow-xl shadow-blue-950/5 backdrop-blur-xl"
    >
      <div className="flex items-center gap-4">
        <span className="grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-blue-700 to-blue-500 text-white shadow-lg shadow-blue-700/20">
          <FileUp size={25} />
        </span>
        <div>
          <h3 className="text-lg font-black text-slate-950">Upload PDF</h3>
          <p className="mt-1 text-sm font-semibold text-slate-500">
            Send files for printout
          </p>
        </div>
      </div>

      <div
        onDragEnter={(event) => {
          event.preventDefault();
          setDragActive(true);
        }}
        onDragOver={(event) => {
          event.preventDefault();
          setDragActive(true);
        }}
        onDragLeave={(event) => {
          event.preventDefault();
          setDragActive(false);
        }}
        onDrop={handleDrop}
        className={`mt-5 rounded-2xl border-2 border-dashed p-4 text-center transition ${
          dragActive
            ? "border-orange-400 bg-orange-50"
            : "border-blue-100 bg-blue-50/60"
        }`}
      >
        <UploadCloud className="mx-auto text-blue-700" size={28} />
        <p className="mt-2 text-sm font-black text-slate-800">
          Drag & drop PDF here
        </p>
        <p className="mt-1 text-xs font-semibold text-slate-500">
          Maximum file size 10MB
        </p>
        <button
          type="button"
          disabled={isUploading}
          onClick={() => inputRef.current?.click()}
          className="mt-4 rounded-full bg-white px-4 py-2 text-sm font-black text-blue-700 shadow-sm transition hover:text-orange-500 disabled:cursor-not-allowed disabled:opacity-60"
        >
          Choose File
        </button>
        <input
          ref={inputRef}
          type="file"
          accept="application/pdf,.pdf"
          className="hidden"
          onChange={(event) => handleFile(event.target.files?.[0])}
        />
      </div>

      {file && (
        <div className="mt-4 flex items-center gap-3 rounded-2xl border border-slate-100 bg-slate-50 p-3">
          <FileText className="text-orange-500" size={22} />
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-black text-slate-900">
              {file.name}
            </p>
            <p className="text-xs font-semibold text-slate-500">
              {(file.size / (1024 * 1024)).toFixed(2)} MB
            </p>
          </div>
          {isComplete ? (
            <CheckCircle2 className="text-green-600" size={22} />
          ) : (
            <button
              type="button"
              disabled={isUploading}
              onClick={removeFile}
              className="grid h-8 w-8 place-items-center rounded-full bg-white text-slate-500 disabled:opacity-50"
            >
              <X size={16} />
            </button>
          )}
        </div>
      )}

      <UploadProgress
        progress={progress}
        isUploading={isUploading}
        isComplete={isComplete}
      />

      <button
        type="button"
        disabled={!file || isUploading}
        onClick={uploadPdf}
        className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-blue-700 px-5 py-3 text-sm font-black text-white shadow-lg shadow-blue-700/20 transition hover:bg-orange-500 disabled:cursor-not-allowed disabled:bg-slate-300 disabled:shadow-none"
      >
        <UploadCloud size={18} className={isUploading ? "animate-pulse" : ""} />
        {isUploading ? "Uploading..." : "Upload"}
      </button>
    </motion.article>
  );
};

export default UploadCard;

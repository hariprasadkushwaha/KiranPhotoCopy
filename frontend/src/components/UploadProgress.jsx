import { CheckCircle2, Loader2 } from "lucide-react";

const UploadProgress = ({ progress, isUploading, isComplete }) => {
  if (!isUploading && !isComplete) return null;

  return (
    <div className="mt-4 rounded-2xl bg-blue-50 p-4">
      <div className="mb-2 flex items-center justify-between gap-3">
        <span className="inline-flex items-center gap-2 text-sm font-black text-blue-900">
          {isComplete ? (
            <CheckCircle2 size={18} className="text-green-600" />
          ) : (
            <Loader2 size={18} className="animate-spin text-blue-700" />
          )}
          {isComplete ? "Upload complete" : "Uploading PDF"}
        </span>
        <span className="text-sm font-black text-blue-700">{progress}%</span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-white">
        <div
          className="h-full rounded-full bg-gradient-to-r from-blue-700 to-orange-500 transition-all duration-300"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
};

export default UploadProgress;

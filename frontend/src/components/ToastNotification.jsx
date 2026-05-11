import { AnimatePresence, motion } from "framer-motion";
import { AlertCircle, CheckCircle2, X } from "lucide-react";

const ToastNotification = ({ toast, onClose }) => {
  const isSuccess = toast?.type === "success";

  return (
    <AnimatePresence>
      {toast && (
        <motion.div
          initial={{ opacity: 0, y: 18, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 18, scale: 0.96 }}
          className={`fixed bottom-24 left-4 right-4 z-50 mx-auto flex max-w-md items-start gap-3 rounded-2xl border p-4 shadow-2xl backdrop-blur-xl sm:left-auto sm:right-6 ${
            isSuccess
              ? "border-green-200 bg-green-50/95 text-green-900"
              : "border-red-200 bg-red-50/95 text-red-900"
          }`}
        >
          {isSuccess ? (
            <CheckCircle2 className="mt-0.5 text-green-600" size={22} />
          ) : (
            <AlertCircle className="mt-0.5 text-red-600" size={22} />
          )}
          <p className="flex-1 text-sm font-bold leading-6">{toast.message}</p>
          <button
            type="button"
            aria-label="Close notification"
            onClick={onClose}
            className="grid h-7 w-7 place-items-center rounded-full bg-white/70"
          >
            <X size={16} />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ToastNotification;

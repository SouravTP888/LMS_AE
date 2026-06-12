import { useLms } from "../hooks/useLms";
import { X, CheckCircle, Info, Award, Unlock, UserPlus } from "lucide-react";

export const ToastContainer = () => {
  const { toasts, removeToast } = useLms();

  const getToastStyles = (type) => {
    switch (type) {
      case "enrollment":
        return {
          bg: "bg-blue-50 dark:bg-blue-950/65",
          border: "border-blue-200 dark:border-blue-800/40",
          text: "text-blue-800 dark:text-blue-200",
          icon: <UserPlus className="h-5 w-5 text-blue-500" />
        };
      case "unlock":
        return {
          bg: "bg-amber-50 dark:bg-amber-950/65",
          border: "border-amber-200 dark:border-amber-800/40",
          text: "text-amber-800 dark:text-amber-200",
          icon: <Unlock className="h-5 w-5 text-amber-500" />
        };
      case "completion":
        return {
          bg: "bg-purple-100 dark:bg-purple-950/65",
          border: "border-purple-300 dark:border-purple-800/40",
          text: "text-purple-900 dark:text-purple-100",
          icon: <Award className="h-6 w-6 text-purple-500 animate-bounce" />
        };
      case "lesson":
        return {
          bg: "bg-emerald-50 dark:bg-emerald-950/65",
          border: "border-emerald-200 dark:border-emerald-800/40",
          text: "text-emerald-800 dark:text-emerald-200",
          icon: <CheckCircle className="h-5 w-5 text-emerald-500" />
        };
      default:
        return {
          bg: "bg-slate-50 dark:bg-slate-900/90",
          border: "border-slate-200 dark:border-slate-800",
          text: "text-slate-800 dark:text-slate-200",
          icon: <Info className="h-5 w-5 text-indigo-500" />
        };
    }
  };

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2 max-w-sm w-full px-4 sm:px-0">
      {toasts.map(toast => {
        const styles = getToastStyles(toast.type);
        return (
          <div
            key={toast.id}
            className={`flex items-start p-4 rounded-xl border shadow-lg ${styles.bg} ${styles.border} ${styles.text} transition-all duration-300 transform translate-y-0 opacity-100 animate-slide-in`}
          >
            <div className="flex-shrink-0 mr-3 mt-0.5">{styles.icon}</div>
            <div className="flex-1 text-sm font-medium pr-2">{toast.message}</div>
            <button
              onClick={() => removeToast(toast.id)}
              className="flex-shrink-0 ml-auto text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
};

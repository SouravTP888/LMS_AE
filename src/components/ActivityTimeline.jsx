import { UserPlus, Unlock, CheckCircle, Award, Trash2, Info, Calendar } from "lucide-react";

export const ActivityTimeline = ({ logs }) => {
  const getLogIcon = (type) => {
    const iconClass = "h-4 w-4";
    switch (type) {
      case "enrollment":
        return {
          icon: <UserPlus className={iconClass} />,
          bg: "bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 border-blue-100 dark:border-blue-900/40",
        };
      case "unlock":
        return {
          icon: <Unlock className={iconClass} />,
          bg: "bg-amber-50 dark:bg-amber-950/60 text-amber-600 dark:text-amber-450 border-amber-100 dark:border-amber-900/40",
        };
      case "lesson":
        return {
          icon: <CheckCircle className={iconClass} />,
          bg: "bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-450 border-emerald-100 dark:border-emerald-900/40",
        };
      case "completion":
        return {
          icon: <Award className={iconClass} />,
          bg: "bg-purple-50 dark:bg-purple-950/60 text-purple-600 dark:text-purple-400 border-purple-100 dark:border-purple-900/40",
        };
      case "delete":
        return {
          icon: <Trash2 className={iconClass} />,
          bg: "bg-rose-50 dark:bg-rose-950/60 text-rose-600 dark:text-rose-455 border-rose-100 dark:border-rose-900/40",
        };
      default:
        return {
          icon: <Info className={iconClass} />,
          bg: "bg-slate-50 dark:bg-slate-900/60 text-slate-600 dark:text-slate-400 border-slate-100 dark:border-slate-800",
        };
    }
  };

  const formatTime = (isoString) => {
    try {
      const date = new Date(isoString);
      const now = new Date();
      const diffMs = now - date;
      const diffMin = Math.floor(diffMs / 60000);
      
      if (diffMin < 1) return "Just now";
      if (diffMin < 60) return `${diffMin}m ago`;
      
      const diffHours = Math.floor(diffMin / 60);
      if (diffHours < 24) return `${diffHours}h ago`;
      
      return date.toLocaleDateString("en-US", { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" });
    } catch {
      return "";
    }
  };

  if (!logs || logs.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center p-8 text-center text-slate-400">
        <Calendar className="h-10 w-10 text-slate-300 dark:text-slate-700 mb-2" />
        <p className="text-sm font-medium">No activity recorded yet</p>
      </div>
    );
  }

  return (
    <div className="relative pl-4 border-l-2 border-purple-100 dark:border-slate-800 space-y-6 py-2">
      {logs.map((log) => {
        const config = getLogIcon(log.type);
        return (
          <div key={log.id} className="relative group">
            {/* Timeline Dot Marker */}
            <div className={`absolute -left-[25px] top-1.5 p-1 rounded-full border shadow-sm ${config.bg} transform group-hover:scale-110 transition-transform duration-200`}>
              {config.icon}
            </div>

            <div className="space-y-1">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                <span className="text-xs font-semibold text-brand-600 dark:text-brand-400 tracking-wide uppercase">
                  {log.type}
                </span>
                <span className="text-[10px] text-slate-400 dark:text-slate-500 font-medium">
                  {formatTime(log.timestamp)}
                </span>
              </div>
              <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
                {log.message}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
};

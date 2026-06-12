export const StatCard = ({ title, value, subtext, icon, trend, colorClass = "from-brand-500 to-purple-600" }) => {
  return (
    <div className="bg-white dark:bg-slate-950 border border-purple-100/50 dark:border-slate-800 rounded-3xl p-6 shadow-sm shadow-purple-100/10 hover:shadow-md transition-all duration-300 transform hover:-translate-y-1 group">
      <div className="flex justify-between items-start">
        <div className="space-y-2">
          <p className="text-sm font-semibold text-slate-400 dark:text-slate-500 tracking-wide uppercase">
            {title}
          </p>
          <h3 className="text-3xl font-extrabold text-slate-900 dark:text-slate-100 tracking-tight">
            {value}
          </h3>
        </div>
        <div className={`p-3.5 rounded-2xl bg-gradient-to-br ${colorClass} text-white shadow-lg shadow-purple-500/10 group-hover:scale-110 transition-transform duration-300`}>
          {icon}
        </div>
      </div>
      {(subtext || trend) && (
        <div className="mt-4 flex items-center gap-2">
          {trend && (
            <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-400">
              {trend}
            </span>
          )}
          {subtext && (
            <span className="text-xs text-slate-400 dark:text-slate-500 font-medium">
              {subtext}
            </span>
          )}
        </div>
      )}
    </div>
  );
};

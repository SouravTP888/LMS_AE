import { Info, Loader2 } from "lucide-react";

// Skeleton card for statistics or list loading
export const SkeletonCard = () => {
  return (
    <div className="bg-white dark:bg-slate-900 border border-purple-100/30 dark:border-slate-800 rounded-3xl p-6 space-y-4 animate-pulse">
      <div className="flex justify-between items-center">
        <div className="h-4 bg-slate-200 dark:bg-slate-850 rounded w-1/3" />
        <div className="h-10 w-10 bg-slate-200 dark:bg-slate-850 rounded-2xl" />
      </div>
      <div className="h-8 bg-slate-200 dark:bg-slate-850 rounded w-2/3" />
      <div className="h-3 bg-slate-200 dark:bg-slate-850 rounded w-1/2" />
    </div>
  );
};

// Full page loader
export const FullPageLoader = () => {
  return (
    <div className="flex-1 flex flex-col items-center justify-center min-h-[300px] gap-3">
      <Loader2 className="h-10 w-10 text-brand-500 animate-spin" />
      <p className="text-sm font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-widest">
        Loading LMS State...
      </p>
    </div>
  );
};

// Empty State layout
export const EmptyState = ({ title = "No Results Found", message = "Try adjusting your filters or search criteria.", icon }) => {
  return (
    <div className="flex flex-col items-center justify-center p-12 text-center bg-white dark:bg-slate-900 border border-dashed border-purple-200 dark:border-slate-800 rounded-3xl max-w-md mx-auto my-6">
      <div className="p-4 rounded-full bg-brand-50 dark:bg-brand-950/40 text-brand-600 dark:text-brand-400 mb-4">
        {icon || <Info className="h-8 w-8" />}
      </div>
      <h3 className="text-lg font-bold text-slate-800 dark:text-slate-200 mb-2">
        {title}
      </h3>
      <p className="text-sm font-medium text-slate-550 dark:text-slate-400">
        {message}
      </p>
    </div>
  );
};

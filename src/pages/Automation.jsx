import { useLms } from "../hooks/useLms";
import { FlowDiagram } from "../components/FlowDiagram";
import { Cpu, Terminal, Play, RotateCcw, PlusCircle, CheckCircle } from "lucide-react";

export const Automation = () => {
  const { logs, simulateEnrollment, simulateRandomLessonCompletion, clearAllData } = useLms();

  const getLogTypeColor = (type) => {
    switch (type) {
      case "enrollment":
        return "text-blue-400";
      case "unlock":
        return "text-amber-400";
      case "completion":
        return "text-purple-400 font-bold";
      case "lesson":
        return "text-emerald-400";
      case "delete":
        return "text-rose-400";
      default:
        return "text-slate-400";
    }
  };

  const getCleanTimestamp = (isoString) => {
    try {
      const date = new Date(isoString);
      return date.toTimeString().split(" ")[0]; // HH:MM:SS
    } catch {
      return "00:00:00";
    }
  };

  return (
    <div className="space-y-8 pb-10 animate-page-transition-enter-active">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-extrabold text-slate-900 dark:text-slate-100 tracking-tight my-0">
          LMS Automation Engine
        </h1>
        <p className="text-sm font-semibold text-slate-450 dark:text-slate-500 uppercase tracking-widest mt-1">
          Simulate workflows, inspect logic triggers, and analyze state transitions
        </p>
      </div>

      {/* Section 1: Visual Workflow Diagram */}
      <section className="space-y-4">
        <h3 className="text-sm font-bold text-slate-450 dark:text-slate-500 uppercase tracking-widest flex items-center gap-2">
          <Cpu className="h-4.5 w-4.5 text-brand-500" />
          <span>Student Workflow Life Cycle</span>
        </h3>
        <FlowDiagram />
      </section>

      {/* Section 2: Sandbox Console & Terminal */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Sandbox Operations card */}
        <div className="lg:col-span-1 bg-white dark:bg-slate-900 border border-purple-100/50 dark:border-slate-800 rounded-3xl p-6 shadow-sm flex flex-col justify-between space-y-6">
          <div className="space-y-3">
            <h3 className="text-base font-extrabold text-slate-900 dark:text-slate-100">
              Interactive Controller
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              Manually trigger background events. The engine will process each call, update state, persistence mechanisms, and print outputs to the live stream.
            </p>
          </div>

          <div className="space-y-3">
            {/* Action 1: Enroll */}
            <button
              onClick={simulateEnrollment}
              className="w-full flex items-center justify-between p-3.5 bg-blue-50/70 hover:bg-blue-100/60 dark:bg-blue-950/20 dark:hover:bg-blue-950/40 border border-blue-100/40 dark:border-blue-900/40 text-blue-700 dark:text-blue-300 rounded-2xl text-xs font-bold transition-all transform hover:scale-[1.01]"
            >
              <div className="flex items-center gap-2.5">
                <PlusCircle className="h-4 w-4" />
                <span>Simulate Student Enrollment</span>
              </div>
              <Play className="h-3.5 w-3.5 fill-current" />
            </button>

            {/* Action 2: Progress lesson */}
            <button
              onClick={simulateRandomLessonCompletion}
              className="w-full flex items-center justify-between p-3.5 bg-emerald-50/70 hover:bg-emerald-100/60 dark:bg-emerald-950/20 dark:hover:bg-emerald-950/40 border border-emerald-100/40 dark:border-emerald-900/40 text-emerald-700 dark:text-emerald-300 rounded-2xl text-xs font-bold transition-all transform hover:scale-[1.01]"
            >
              <div className="flex items-center gap-2.5">
                <CheckCircle className="h-4 w-4" />
                <span>Simulate Lesson Completion</span>
              </div>
              <Play className="h-3.5 w-3.5 fill-current" />
            </button>

            {/* Action 3: Reset database */}
            <button
              onClick={clearAllData}
              className="w-full flex items-center gap-2.5 p-3.5 bg-slate-50 hover:bg-slate-100 dark:bg-slate-800/60 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-750 text-slate-700 dark:text-slate-300 rounded-2xl text-xs font-bold transition-all transform hover:scale-[1.01]"
            >
              <RotateCcw className="h-4 w-4" />
              <span>Reset State Database</span>
            </button>
          </div>

          <div className="p-4 bg-purple-50/35 dark:bg-slate-950/40 border border-purple-100/30 dark:border-slate-850 rounded-2xl">
            <span className="text-[10px] uppercase font-bold text-brand-650 dark:text-brand-450 tracking-wider">
              Automatic Progression Schema
            </span>
            <p className="text-[10px] text-slate-450 dark:text-slate-500 mt-1 leading-relaxed">
              Calculations run sequentially. Interests set track; lessons completions unlock next items; full module checklists trigger module unlocks; 100% path completions award a completion badge.
            </p>
          </div>
        </div>

        {/* Live Stream Terminal logs */}
        <div className="lg:col-span-2 bg-slate-950 border border-slate-800 rounded-3xl p-6 shadow-2xl flex flex-col h-[480px]">
          <div className="flex justify-between items-center pb-4 border-b border-slate-800">
            <div className="flex items-center gap-2">
              <Terminal className="h-4 w-4 text-emerald-450" />
              <span className="text-xs font-extrabold text-slate-200 tracking-wider uppercase">
                Transaction Console Stream
              </span>
            </div>
            <div className="flex gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-rose-500" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-500" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
            </div>
          </div>

          {/* Terminal body */}
          <div className="flex-1 overflow-y-auto font-mono text-xs space-y-2.5 py-4 pr-1 text-slate-300 select-all">
            {logs.length === 0 ? (
              <p className="text-slate-650 italic text-center pt-8">Console idle. Awaiting operations trigger...</p>
            ) : (
              logs.map((log) => (
                <div key={log.id} className="flex items-start gap-2 leading-relaxed">
                  <span className="text-slate-600 shrink-0">
                    [{getCleanTimestamp(log.timestamp)}]
                  </span>
                  <span className="text-emerald-500 font-bold shrink-0">
                    [LMS-SYS]
                  </span>
                  <span className={`${getLogTypeColor(log.type)} flex-1`}>
                    {log.message}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>

      </section>
    </div>
  );
};

import { useState } from "react";
import { useLms } from "../hooks/useLms";
import {
  Layers,
  BookOpen,
  Clock,
  Compass,
  ChevronDown,
  ChevronUp,
  Layout,
  Server,
  Globe,
  Database,
  Cpu,
  Lock
} from "lucide-react";

export const Tracks = () => {
  const { tracks, students } = useLms();
  const [expandedTrackId, setExpandedTrackId] = useState("frontend");

  const getTrackIcon = (iconName) => {
    const defaultClass = `h-6 w-6 text-white`;
    switch (iconName) {
      case "Layout":
        return <div className={`p-3.5 rounded-2xl bg-blue-500 shadow-md shadow-blue-500/10`}><Layout className={defaultClass} /></div>;
      case "Server":
        return <div className={`p-3.5 rounded-2xl bg-emerald-500 shadow-md shadow-emerald-500/10`}><Server className={defaultClass} /></div>;
      case "Globe":
        return <div className={`p-3.5 rounded-2xl bg-purple-500 shadow-md shadow-purple-500/10`}><Globe className={defaultClass} /></div>;
      case "Database":
        return <div className={`p-3.5 rounded-2xl bg-amber-500 shadow-md shadow-amber-500/10`}><Database className={defaultClass} /></div>;
      case "Cpu":
        return <div className={`p-3.5 rounded-2xl bg-rose-500 shadow-md shadow-rose-500/10`}><Cpu className={defaultClass} /></div>;
      default:
        return <div className={`p-3.5 rounded-2xl bg-slate-500 shadow-md`}><Layers className={defaultClass} /></div>;
    }
  };

  const handleTrackToggle = (trackId) => {
    setExpandedTrackId(prev => prev === trackId ? null : trackId);
  };

  return (
    <div className="space-y-8 pb-10 animate-page-transition-enter-active">
      {/* Title */}
      <div>
        <h1 className="text-3xl font-extrabold text-slate-900 dark:text-slate-100 tracking-tight my-0">
          Learning Pathways
        </h1>
        <p className="text-sm font-semibold text-slate-450 dark:text-slate-500 uppercase tracking-widest mt-1">
          Explore course structures and progression limits
        </p>
      </div>

      {/* Tracks Overview Accordion / List */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left 1 Column: Tracks Selection */}
        <div className="lg:col-span-1 space-y-4">
          {tracks.map((track) => {
            const studentCount = students.filter(s => s.trackId === track.id).length;
            const isExpanded = expandedTrackId === track.id;
            
            return (
              <div
                key={track.id}
                onClick={() => handleTrackToggle(track.id)}
                className={`p-5 rounded-3xl border transition-all duration-200 cursor-pointer ${
                  isExpanded
                    ? "bg-white dark:bg-slate-900 border-brand-300 dark:border-brand-850 shadow-md shadow-purple-100/10 scale-[1.01]"
                    : "bg-white dark:bg-slate-900/60 border-purple-100/50 dark:border-slate-800 hover:border-purple-200 dark:hover:border-slate-750"
                }`}
              >
                <div className="flex gap-4">
                  {getTrackIcon(track.icon)}
                  <div className="space-y-1.5 flex-1 min-w-0">
                    <h3 className="font-extrabold text-sm text-slate-900 dark:text-slate-100 truncate">
                      {track.title}
                    </h3>
                    <div className="flex flex-wrap gap-3 text-[10px] font-bold text-slate-400 dark:text-slate-500 tracking-wide uppercase">
                      <span className="flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5 text-slate-350" />
                        {track.estimatedTime}
                      </span>
                      <span className="flex items-center gap-1">
                        <BookOpen className="h-3.5 w-3.5 text-slate-350" />
                        {track.modules.length} Modules
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-4 pt-4 border-t border-purple-100/30 dark:border-slate-850 flex justify-between items-center text-xs font-semibold text-slate-400">
                  <span>Enrolled: {studentCount} Students</span>
                  <span className="text-brand-650 dark:text-brand-400 flex items-center gap-1">
                    {isExpanded ? (
                      <>
                        <span>Hide Map</span>
                        <ChevronUp className="h-3.5 w-3.5" />
                      </>
                    ) : (
                      <>
                        <span>View Map</span>
                        <ChevronDown className="h-3.5 w-3.5" />
                      </>
                    )}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Right 2 Columns: Expanded Track Map */}
        <div className="lg:col-span-2">
          {expandedTrackId ? (
            (() => {
              const selectedTrack = tracks.find(t => t.id === expandedTrackId);
              return (
                <div className="bg-white dark:bg-slate-900 border border-purple-100/50 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-6">
                  {/* Selected Track Details */}
                  <div className="space-y-2">
                    <span className="text-xs font-bold text-brand-600 dark:text-brand-400 uppercase tracking-widest flex items-center gap-1">
                      <Compass className="h-4 w-4" />
                      Curriculum Road Map
                    </span>
                    <h2 className="text-2xl font-extrabold text-slate-900 dark:text-slate-100 tracking-tight">
                      {selectedTrack.title}
                    </h2>
                    <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                      {selectedTrack.description}
                    </p>
                  </div>

                  {/* Modules & Lesson lists */}
                  <div className="space-y-6 relative pl-3 border-l border-purple-100 dark:border-slate-800">
                    {selectedTrack.modules.map((m, mIdx) => (
                      <div key={m.id} className="relative space-y-3">
                        {/* Bullet circle */}
                        <div className="absolute -left-[18px] top-1 h-2.5 w-2.5 rounded-full bg-brand-500 ring-4 ring-white dark:ring-slate-900" />
                        
                        <div className="space-y-1">
                          <span className="text-[10px] font-bold text-brand-600 dark:text-brand-400 tracking-wider uppercase">
                            Module 0{mIdx + 1}
                          </span>
                          <h4 className="text-base font-extrabold text-slate-900 dark:text-slate-100">
                            {m.title}
                          </h4>
                          <p className="text-xs text-slate-500 dark:text-slate-400">
                            {m.description}
                          </p>
                        </div>

                        {/* Lessons array grid */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pl-2 pt-1">
                          {m.lessons.map((lesson) => (
                            <div
                              key={lesson.id}
                              className="flex justify-between items-center p-3 rounded-xl border border-purple-100/40 dark:border-slate-850 bg-brand-50/10 dark:bg-slate-950/20"
                            >
                              <span className="text-xs font-semibold text-slate-700 dark:text-slate-350 pr-2">
                                {lesson.title}
                              </span>
                              <span className="text-[10px] font-bold text-slate-400 dark:text-slate-550 shrink-0">
                                {lesson.duration}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Lock policy summary banner */}
                  <div className="p-4 bg-purple-50/40 dark:bg-slate-850/30 border border-purple-150 dark:border-slate-800 rounded-2xl flex items-start gap-3">
                    <Lock className="h-5 w-5 text-brand-500 shrink-0 mt-0.5" />
                    <div className="space-y-1 text-xs text-slate-600 dark:text-slate-450 leading-normal">
                      <p className="font-bold text-slate-800 dark:text-slate-300">Sequential Locking Policy Enforced</p>
                      <p>Modules are locked in descending order. Completion of Module 01 unlocks Module 02 automatically. Lessons must be done in sequential list order.</p>
                    </div>
                  </div>
                </div>
              );
            })()
          ) : (
            <div className="bg-white dark:bg-slate-900 border border-dashed border-purple-200 dark:border-slate-800 rounded-3xl p-12 text-center text-slate-450 flex flex-col items-center justify-center min-h-[350px]">
              <Compass className="h-10 w-10 text-slate-350 mb-3 animate-pulse-slow" />
              <h3 className="font-bold text-slate-700 dark:text-slate-300 mb-1">Select a Track to Inspect</h3>
              <p className="text-xs font-medium max-w-xs leading-normal">Click on any learning pathway cards in the left list to review detailed module structures.</p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

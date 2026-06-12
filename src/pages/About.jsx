import { Shield, Database, GitBranch } from "lucide-react";

export const About = () => {
  return (
    <div className="space-y-10 pb-16 animate-page-transition-enter-active">
      {/* Title */}
      <div>
        <h1 className="text-3xl font-extrabold text-slate-900 dark:text-slate-100 tracking-tight my-0">
          System Architecture
        </h1>
        <p className="text-sm font-semibold text-slate-450 dark:text-slate-500 uppercase tracking-widest mt-1">
          Technical specifications, data flow structures, and logic algorithms
        </p>
      </div>

      {/* Grid: Architecture Overview */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Core Pillars */}
        <div className="lg:col-span-1 space-y-6">
          <div className="p-6 bg-white dark:bg-slate-900 border border-purple-100/50 dark:border-slate-800 rounded-3xl shadow-sm space-y-4">
            <h3 className="font-extrabold text-base text-slate-900 dark:text-slate-100 flex items-center gap-2">
              <Shield className="h-5 w-5 text-brand-600" />
              <span>Core Pillars</span>
            </h3>
            
            <div className="space-y-4 text-xs font-semibold text-slate-600 dark:text-slate-400">
              <div className="space-y-1">
                <h4 className="text-slate-800 dark:text-slate-200">1. Client-Side Automation</h4>
                <p className="font-normal text-[11px] leading-relaxed">Runs entirely in the browser, matching GitHub Pages requirements. Avoids complex servers by implementing algorithms directly in React state.</p>
              </div>

              <div className="space-y-1">
                <h4 className="text-slate-800 dark:text-slate-200">2. Local Storage Syncing</h4>
                <p className="font-normal text-[11px] leading-relaxed">Ensures state persistence. All modifications, checklist edits, logs, theme setups, and new student creations sync instantly.</p>
              </div>

              <div className="space-y-1">
                <h4 className="text-slate-800 dark:text-slate-200">3. Declarative UI Cascading</h4>
                <p className="font-normal text-[11px] leading-relaxed">Progression percentages are not stored statically. They are dynamically derived at render time, preventing state de-synchronization issues.</p>
              </div>
            </div>
          </div>

          <div className="p-6 bg-white dark:bg-slate-900 border border-purple-100/50 dark:border-slate-800 rounded-3xl shadow-sm space-y-3">
            <h3 className="font-extrabold text-base text-slate-900 dark:text-slate-100 flex items-center gap-2">
              <Database className="h-5 w-5 text-brand-600" />
              <span>Student Data Schema</span>
            </h3>
            <pre className="font-mono text-[10px] bg-slate-950 text-slate-300 p-3 rounded-2xl overflow-x-auto leading-relaxed border border-slate-800">
{`{
  id: "stud-21",
  name: "Kavya Nair",
  email: "kavya.nair@lms.edu",
  interests: ["React", "UI/UX"],
  trackId: "frontend",
  completedLessons: [
    "fe-m1-l1", 
    "fe-m1-l2"
  ],
  currentModuleId: "fe-m1",
  currentLessonId: "fe-m1-l3",
  status: "Active",
  joinedAt: "2026-06-12"
}`}
            </pre>
          </div>
        </div>

        {/* Right 2 Columns: Flowcharts & Algorithms */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* Data Flow Diagram Card */}
          <div className="bg-white dark:bg-slate-900 border border-purple-100/50 dark:border-slate-800 rounded-3xl p-6 shadow-sm">
            <h3 className="text-base font-bold text-slate-800 dark:text-slate-200 mb-6 flex items-center gap-2">
              <GitBranch className="h-5 w-5 text-brand-500" />
              <span>Data Stream Flowchart</span>
            </h3>

            {/* Unicode flowchart grid */}
            <div className="space-y-4 text-xs font-mono bg-slate-50 dark:bg-slate-950 p-6 rounded-2xl border border-purple-100/40 dark:border-slate-850 overflow-x-auto">
              <div className="flex flex-col items-center space-y-2.5">
                <div className="px-4 py-2 bg-blue-100 text-blue-800 dark:bg-blue-950/60 dark:text-blue-300 border border-blue-200 dark:border-blue-900/30 rounded-xl font-bold">
                  User Registration (Interests List)
                </div>
                <div>↓</div>
                <div className="px-4 py-2 bg-indigo-100 text-indigo-800 dark:bg-indigo-950/60 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-900/30 rounded-xl font-bold">
                  Track Match Engine (Weights overlap calculation)
                </div>
                <div>↓</div>
                <div className="px-4 py-2 bg-purple-100 text-purple-800 dark:bg-purple-950/60 dark:text-purple-300 border border-purple-200 dark:border-purple-900/30 rounded-xl font-bold">
                  Initialize locks (Mark Module 1 open, set locks on module 2, 3, etc.)
                </div>
                <div>↓</div>
                <div className="px-4 py-2 bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300 border border-amber-200 dark:border-amber-900/30 rounded-xl font-bold">
                  Lesson Toggle Completion Event
                </div>
                <div>↓</div>
                <div className="px-4 py-2 bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-900/30 rounded-xl font-bold">
                  Recalculate first uncompleted lesson → Cascade module unlock & badge checks
                </div>
              </div>
            </div>
          </div>

          {/* Logic Algorithms Explained */}
          <div className="bg-white dark:bg-slate-900 border border-purple-100/50 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-6">
            <h3 className="text-base font-bold text-slate-800 dark:text-slate-200">
              Algorithm Documentation
            </h3>

            <div className="space-y-4">
              {/* Algorithm 1: Interest matcher */}
              <div className="space-y-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                  1. Interest Track Assignment
                </h4>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  Scans interest tags (e.g., "React", "PostgreSQL", "Statistics"). Computes overlapping intersections with static weight pools of each track. The track scoring the highest matching count is assigned. Ties default to Frontend Development.
                </p>
              </div>

              {/* Algorithm 2: Sequential Module Unlocking */}
              <div className="space-y-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                  2. Sequential Module Unlocking Logic
                </h4>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed font-semibold">
                  A module is evaluated as unlocked if it is the first module in the track array, OR if all lessons inside the preceding module exist in the student's `completedLessons` checklist.
                </p>
                <div className="p-3 bg-slate-950 text-slate-350 font-mono text-[11px] rounded-xl border border-slate-800 overflow-x-auto leading-relaxed">
{`const isUnlocked = mIdx === 0 || track.modules[mIdx - 1].lessons.every(
  lesson => completedLessons.includes(lesson.id)
);`}
                </div>
              </div>

              {/* Algorithm 3: Smart Advancement & Completion */}
              <div className="space-y-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                  3. Progression & Completion Trigger
                </h4>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  Whenever a lesson is completed, the system scans the curriculum list. The first uncompleted lesson becomes the current milestone. If all track lessons are completed, the student status triggers to "Completed", which writes a timeline log entry and creates a unique completion badge.
                </p>
              </div>
            </div>
          </div>

        </div>
      </section>
    </div>
  );
};

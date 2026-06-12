import { useLms } from "../hooks/useLms";
import { StatCard } from "../components/StatCard";
import { ActivityTimeline } from "../components/ActivityTimeline";
import {
  Users,
  Award,
  Layers,
  CheckCircle,
  Hourglass,
  TrendingUp,
  Sparkles
} from "lucide-react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  Legend
} from "recharts";

export const Dashboard = () => {
  const { students, tracks, logs } = useLms();

  // 1. Math / Stats Calculations
  const totalStudents = students.length;
  const completedStudents = students.filter(s => s.status === "Completed").length;
  const pausedStudents = students.filter(s => s.status === "Paused").length;
  const activeStudentsCount = students.filter(s => s.status === "Active").length;
  
  const completionRate = totalStudents > 0 ? Math.round((completedStudents / totalStudents) * 100) : 0;
  
  // Completed lessons sum
  const totalCompletedLessons = students.reduce((acc, curr) => acc + curr.completedLessons.length, 0);

  // Active tracks is count of unique tracks that have students
  const activeTracksCount = tracks.filter(t => students.some(s => s.trackId === t.id)).length;

  // 2. Upcoming Unlocks Logic
  // Students who have completed all but one lesson in their current module
  const upcomingUnlocks = students
    .filter(student => student.status === "Active")
    .map(student => {
      const track = tracks.find(t => t.id === student.trackId);
      if (!track) return null;
      
      const currentModule = track.modules.find(m => m.id === student.currentModuleId);
      if (!currentModule) return null;

      // Lessons in current module
      const modLessons = currentModule.lessons.map(l => l.id);
      const completedInMod = modLessons.filter(id => student.completedLessons.includes(id)).length;
      const totalInMod = modLessons.length;
      const remaining = totalInMod - completedInMod;

      return {
        student,
        trackTitle: track.title,
        moduleTitle: currentModule.title,
        completedInMod,
        totalInMod,
        remaining
      };
    })
    .filter(item => item && item.remaining === 1) // strictly 1 lesson left to unlock
    .slice(0, 5); // top 5

  // 3. Analytics Chart Data Compilation

  // Track Popularity (Pie Chart)
  const trackPopularityData = tracks.map(t => {
    const count = students.filter(s => s.trackId === t.id).length;
    return {
      name: t.title.replace(" Development", "").replace(" & Machine Learning", " / ML"),
      value: count
    };
  });

  const PIE_COLORS = ["#8b5cf6", "#3b82f6", "#10b981", "#f59e0b", "#ef4444"];

  // Student Progress Distribution (Bar Chart)
  // Divide students into progress buckets: 0-20%, 21-40%, 41-60%, 61-80%, 81-100%
  const distributionData = [
    { range: "0-20%", students: 0 },
    { range: "21-40%", students: 0 },
    { range: "41-60%", students: 0 },
    { range: "61-80%", students: 0 },
    { range: "81-100%", students: 0 }
  ];

  students.forEach(student => {
    const track = tracks.find(t => t.id === student.trackId);
    if (!track) return;
    const total = track.modules.flatMap(m => m.lessons).length;
    const completed = student.completedLessons.length;
    const percent = total > 0 ? (completed / total) * 100 : 0;

    if (percent <= 20) distributionData[0].students++;
    else if (percent <= 40) distributionData[1].students++;
    else if (percent <= 60) distributionData[2].students++;
    else if (percent <= 80) distributionData[3].students++;
    else distributionData[4].students++;
  });

  // Completion Trends (Area Chart - monthly mock data representing growing completions)
  const completionTrendsData = [
    { month: "Jan", enrolls: 8, completions: 1 },
    { month: "Feb", enrolls: 15, completions: 2 },
    { month: "Mar", enrolls: 24, completions: 4 },
    { month: "Apr", enrolls: 32, completions: 6 },
    { month: "May", enrolls: 41, completions: 8 },
    { month: "Jun", enrolls: 50, completions: completedStudents } // bind live count to current month
  ];

  // Active vs Completed (Pie Chart)
  const statusDistributionData = [
    { name: "Active", value: activeStudentsCount, color: "#10b981" },
    { name: "Completed", value: completedStudents, color: "#8b5cf6" },
    { name: "Paused", value: pausedStudents, color: "#f59e0b" }
  ];

  // Completion Rates by Track (Bar Chart)
  const trackCompletionRates = tracks.map(t => {
    const trackStudents = students.filter(s => s.trackId === t.id);
    const completed = trackStudents.filter(s => s.status === "Completed").length;
    const rate = trackStudents.length > 0 ? Math.round((completed / trackStudents.length) * 100) : 0;
    return {
      name: t.title.replace(" Development", "").replace(" & Machine Learning", " / ML"),
      rate
    };
  });

  return (
    <div className="space-y-8 pb-10 animate-page-transition-enter-active">
      {/* Title Header */}
      <div className="flex flex-col md:flex-row justify-between md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 dark:text-slate-100 tracking-tight my-0">
            LMS Automation Center
          </h1>
          <p className="text-sm font-semibold text-slate-450 dark:text-slate-500 uppercase tracking-widest mt-1">
            Real-time track assignment and unlock analytics
          </p>
        </div>
        
        <div className="flex items-center gap-2 px-4 py-2 bg-emerald-50 dark:bg-emerald-950/45 border border-emerald-100 dark:border-emerald-900/40 rounded-2xl w-fit">
          <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-xs font-bold text-emerald-800 dark:text-emerald-300">
            State Engine Active
          </span>
        </div>
      </div>

      {/* Grid Statistics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Students"
          value={totalStudents}
          subtext="Mock enrollment base"
          icon={<Users className="h-6 w-6" />}
          colorClass="from-blue-500 to-indigo-500"
        />
        <StatCard
          title="Completed Tracks"
          value={completedStudents}
          subtext={`${completionRate}% Completion Rate`}
          icon={<Award className="h-6 w-6" />}
          colorClass="from-purple-500 to-pink-500"
          trend={`+${completionRate}%`}
        />
        <StatCard
          title="Active Tracks"
          value={activeTracksCount}
          subtext="Configured learning tracks"
          icon={<Layers className="h-6 w-6" />}
          colorClass="from-emerald-500 to-teal-500"
        />
        <StatCard
          title="Completed Lessons"
          value={totalCompletedLessons}
          subtext="Self-paced task checklist"
          icon={<CheckCircle className="h-6 w-6" />}
          colorClass="from-amber-500 to-orange-500"
        />
      </div>

      {/* Main Analytics Section (Two Columns) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left 2 Columns: Charts */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* Trend Area Chart */}
          <div className="bg-white dark:bg-slate-900 border border-purple-100/50 dark:border-slate-800 rounded-3xl p-6 shadow-sm">
            <h3 className="text-base font-bold text-slate-800 dark:text-slate-200 mb-6 flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-brand-500" />
              <span>Enrollment & Completion Growth</span>
            </h3>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={completionTrendsData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorEnrolls" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.2}/>
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorCompletions" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.2}/>
                      <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" className="dark:stroke-slate-800" />
                  <XAxis dataKey="month" stroke="#94a3b8" fontSize={12} tickLine={false} />
                  <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                  <Tooltip
                    contentStyle={{
                      background: "rgba(255, 255, 255, 0.95)",
                      border: "1px solid #e2e8f0",
                      borderRadius: "12px",
                      boxShadow: "0 4px 6px -1px rgba(0,0,0,0.05)"
                    }}
                    labelClassName="text-slate-800 font-bold text-xs"
                    itemStyle={{ fontSize: "12px" }}
                  />
                  <Legend iconType="circle" wrapperStyle={{ fontSize: "12px", pt: 10 }} />
                  <Area type="monotone" dataKey="enrolls" name="Enrolled Students" stroke="#3b82f6" strokeWidth={2} fillOpacity={1} fill="url(#colorEnrolls)" />
                  <Area type="monotone" dataKey="completions" name="Completed Students" stroke="#8b5cf6" strokeWidth={2} fillOpacity={1} fill="url(#colorCompletions)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Sub Grid: Distribution and popular tracks */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Student Progress Distribution */}
            <div className="bg-white dark:bg-slate-900 border border-purple-100/50 dark:border-slate-800 rounded-3xl p-6 shadow-sm">
              <h3 className="text-base font-bold text-slate-800 dark:text-slate-200 mb-4">
                Progress Distribution
              </h3>
              <div className="h-60">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={distributionData} margin={{ left: -20, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" className="dark:stroke-slate-800" />
                    <XAxis dataKey="range" stroke="#94a3b8" fontSize={11} tickLine={false} />
                    <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
                    <Tooltip contentStyle={{ borderRadius: "10px" }} />
                    <Bar dataKey="students" name="Students" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Track Popularity */}
            <div className="bg-white dark:bg-slate-900 border border-purple-100/50 dark:border-slate-800 rounded-3xl p-6 shadow-sm">
              <h3 className="text-base font-bold text-slate-800 dark:text-slate-200 mb-4">
                Track Popularity
              </h3>
              <div className="h-60">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={trackPopularityData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={4}
                      dataKey="value"
                    >
                      {trackPopularityData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                    <Legend layout="horizontal" verticalAlign="bottom" align="center" iconType="circle" wrapperStyle={{ fontSize: "10px" }} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Sub Grid 2: Track completion rates and active/completed counts */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Completion Rates by Track */}
            <div className="bg-white dark:bg-slate-900 border border-purple-100/50 dark:border-slate-800 rounded-3xl p-6 shadow-sm">
              <h3 className="text-base font-bold text-slate-800 dark:text-slate-200 mb-4">
                Completion Rates by Track (%)
              </h3>
              <div className="h-60">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={trackCompletionRates} layout="vertical" margin={{ left: 10, right: 10 }}>
                    <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f1f5f9" className="dark:stroke-slate-800" />
                    <XAxis type="number" stroke="#94a3b8" fontSize={11} tickLine={false} />
                    <YAxis dataKey="name" type="category" stroke="#94a3b8" fontSize={11} tickLine={false} width={80} />
                    <Tooltip contentStyle={{ borderRadius: "10px" }} />
                    <Bar dataKey="rate" name="Completion Rate" fill="#10b981" radius={[0, 4, 4, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Active vs Completed */}
            <div className="bg-white dark:bg-slate-900 border border-purple-100/50 dark:border-slate-800 rounded-3xl p-6 shadow-sm">
              <h3 className="text-base font-bold text-slate-800 dark:text-slate-200 mb-4">
                Active vs Paused vs Completed
              </h3>
              <div className="h-60">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={statusDistributionData}
                      cx="50%"
                      cy="45%"
                      outerRadius={75}
                      labelLine={false}
                      dataKey="value"
                    >
                      {statusDistributionData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                    <Legend iconType="circle" wrapperStyle={{ fontSize: "11px" }} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

        </div>

        {/* Right 1 Column: Upcoming unlocks & Timeline */}
        <div className="space-y-8">
          
          {/* Upcoming Unlocks Panel */}
          <div className="bg-white dark:bg-slate-900 border border-purple-100/50 dark:border-slate-800 rounded-3xl p-6 shadow-sm">
            <h3 className="text-base font-bold text-slate-800 dark:text-slate-200 mb-4 flex items-center gap-2">
              <Hourglass className="h-5 w-5 text-amber-500" />
              <span>Upcoming Unlocks</span>
            </h3>
            
            {upcomingUnlocks.length === 0 ? (
              <div className="text-center py-6 text-slate-400">
                <p className="text-xs font-semibold">No students immediately close to unlocks</p>
                <p className="text-[10px] text-slate-400 mt-1">Students with 1 lesson remaining in their current module trigger here.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {upcomingUnlocks.map(({ student, trackTitle, moduleTitle, completedInMod, totalInMod }) => (
                  <div
                    key={student.id}
                    className="p-3.5 bg-brand-50/50 dark:bg-slate-800/40 rounded-2xl border border-purple-100/30 dark:border-slate-850 space-y-2.5"
                  >
                    <div className="flex justify-between items-start">
                      <div className="space-y-0.5">
                        <h4 className="text-xs font-bold text-slate-900 dark:text-slate-100">
                          {student.name}
                        </h4>
                        <p className="text-[10px] text-slate-400 dark:text-slate-500 font-semibold uppercase">
                          {trackTitle}
                        </p>
                      </div>
                      <span className="flex items-center text-[10px] font-bold text-brand-700 bg-brand-100 dark:text-brand-300 dark:bg-brand-950 px-2 py-0.5 rounded">
                        <Sparkles className="h-2.5 w-2.5 mr-1 text-purple-500" /> 1 Lesson Left
                      </span>
                    </div>

                    <div className="space-y-1">
                      <div className="flex justify-between text-[10px] font-bold text-slate-400">
                        <span>Current: {moduleTitle}</span>
                        <span>{completedInMod}/{totalInMod}</span>
                      </div>
                      <div className="w-full bg-slate-200 dark:bg-slate-700 h-1.5 rounded-full overflow-hidden">
                        <div
                          className="bg-brand-500 h-full rounded-full"
                          style={{ width: `${(completedInMod / totalInMod) * 100}%` }}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Activity Timeline Panel */}
          <div className="bg-white dark:bg-slate-900 border border-purple-100/50 dark:border-slate-800 rounded-3xl p-6 shadow-sm">
            <h3 className="text-base font-bold text-slate-800 dark:text-slate-200 mb-6 flex items-center gap-2">
              <CheckCircle className="h-5 w-5 text-emerald-500" />
              <span>Live Engine Activity</span>
            </h3>
            
            <div className="max-h-[500px] overflow-y-auto pr-1">
              <ActivityTimeline logs={logs.slice(0, 10)} />
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};

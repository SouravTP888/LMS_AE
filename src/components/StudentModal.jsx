import { useState } from "react";
import { useLms } from "../hooks/useLms";
import {
  X,
  Mail,
  Calendar,
  Lock,
  Unlock,
  CheckCircle2,
  Circle,
  Award,
  BookOpen,
  Edit2,
  Trash2
} from "lucide-react";

export const StudentModal = ({ student, onClose }) => {
  const { tracks, toggleLessonCompletion, editStudent, deleteStudent } = useLms();
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState(student.name);
  const [editEmail, setEditEmail] = useState(student.email);
  const [editStatus, setEditStatus] = useState(student.status);

  const track = tracks.find((t) => t.id === student.trackId);
  if (!track) return null;

  // Calculate percentages
  const totalLessonsCount = track.modules.flatMap(m => m.lessons).length;
  const completedLessonsCount = student.completedLessons.length;
  const trackPercentage = totalLessonsCount > 0 ? Math.round((completedLessonsCount / totalLessonsCount) * 100) : 0;

  // Determine which modules are unlocked
  // A module is unlocked if all previous modules have 100% of their lessons completed
  const modulesWithLockStatus = [];
  let isPrevModuleCompleted = true;
  for (let mIdx = 0; mIdx < track.modules.length; mIdx++) {
    const m = track.modules[mIdx];
    const moduleLessons = m.lessons.map(l => l.id);
    const completedInMod = moduleLessons.filter(lId => student.completedLessons.includes(lId)).length;
    const isModFinished = completedInMod === m.lessons.length;
    const isUnlocked = mIdx === 0 || isPrevModuleCompleted;

    modulesWithLockStatus.push({
      ...m,
      isUnlocked,
      completedCount: completedInMod,
      percentage: Math.round((completedInMod / m.lessons.length) * 100),
      isFinished: isModFinished
    });

    isPrevModuleCompleted = isUnlocked && isModFinished;
  }

  // Determine lesson unlock state
  // In a sequential system, a lesson is unlocked if it is already completed, OR if it's the very next uncompleted lesson.
  const allLessonsOrdered = track.modules.flatMap(m => m.lessons);
  const firstUncompletedIndex = allLessonsOrdered.findIndex(l => !student.completedLessons.includes(l.id));

  const isLessonUnlocked = (lessonId, modIsUnlocked) => {
    if (!modIsUnlocked) return false;
    const lessonIndex = allLessonsOrdered.findIndex(l => l.id === lessonId);
    // Unlocked if completed, or if it is the first uncompleted lesson
    return student.completedLessons.includes(lessonId) || lessonIndex === firstUncompletedIndex;
  };

  const handleSaveChanges = (e) => {
    e.preventDefault();
    editStudent(student.id, {
      name: editName,
      email: editEmail,
      status: editStatus
    });
    setIsEditing(false);
  };

  const handleDelete = () => {
    if (window.confirm(`Are you sure you want to delete ${student.name}? This action is permanent.`)) {
      deleteStudent(student.id);
      onClose();
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "Completed":
        return "bg-purple-100 text-purple-700 dark:bg-purple-950/60 dark:text-purple-300";
      case "Paused":
        return "bg-amber-100 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300";
      default:
        return "bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300";
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 backdrop-blur-sm p-4 overflow-y-auto">
      <div className="bg-white dark:bg-slate-900 border border-purple-100 dark:border-slate-800 rounded-3xl w-full max-w-4xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden animate-page-transition-enter-active">
        {/* Modal Header */}
        <div className="flex justify-between items-start p-6 border-b border-purple-100/60 dark:border-slate-850 bg-brand-50/20 dark:bg-slate-900/40">
          <div>
            {isEditing ? (
              <form onSubmit={handleSaveChanges} className="space-y-3 mt-2">
                <div className="flex flex-wrap gap-3">
                  <input
                    type="text"
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                    required
                    className="px-3 py-1.5 text-sm border border-purple-200 dark:border-slate-700 rounded-xl bg-transparent focus:outline-none focus:ring-2 focus:ring-brand-500"
                  />
                  <input
                    type="email"
                    value={editEmail}
                    onChange={(e) => setEditEmail(e.target.value)}
                    required
                    className="px-3 py-1.5 text-sm border border-purple-200 dark:border-slate-700 rounded-xl bg-transparent focus:outline-none focus:ring-2 focus:ring-brand-500"
                  />
                  <select
                    value={editStatus}
                    onChange={(e) => setEditStatus(e.target.value)}
                    className="px-3 py-1.5 text-sm border border-purple-200 dark:border-slate-700 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-500"
                  >
                    <option value="Active">Active</option>
                    <option value="Paused">Paused</option>
                    <option value="Completed">Completed</option>
                  </select>
                </div>
                <div className="flex gap-2">
                  <button type="submit" className="px-3 py-1 bg-brand-600 text-white rounded-lg text-xs font-semibold hover:bg-brand-700 transition-colors">
                    Save
                  </button>
                  <button type="button" onClick={() => setIsEditing(false)} className="px-3 py-1 bg-slate-200 dark:bg-slate-850 rounded-lg text-xs font-semibold transition-colors">
                    Cancel
                  </button>
                </div>
              </form>
            ) : (
              <div className="space-y-1.5">
                <div className="flex items-center gap-3">
                  <h2 className="text-2xl font-extrabold text-slate-900 dark:text-slate-100 tracking-tight">
                    {student.name}
                  </h2>
                  <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${getStatusColor(student.status)}`}>
                    {student.status}
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-slate-450 dark:text-slate-500">
                  <span className="flex items-center gap-1">
                    <Mail className="h-3.5 w-3.5" />
                    {student.email}
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar className="h-3.5 w-3.5" />
                    Enrolled on {student.joinedAt}
                  </span>
                </div>
              </div>
            )}
          </div>
          <div className="flex items-center gap-2">
            {!isEditing && (
              <>
                <button
                  onClick={() => setIsEditing(true)}
                  className="p-2 text-slate-450 hover:text-brand-600 dark:hover:text-brand-400 hover:bg-purple-50 dark:hover:bg-slate-800 rounded-xl transition-all"
                  title="Edit Student Profile"
                >
                  <Edit2 className="h-4.5 w-4.5" />
                </button>
                <button
                  onClick={handleDelete}
                  className="p-2 text-slate-450 hover:text-rose-600 dark:hover:text-rose-450 hover:bg-rose-50 dark:hover:bg-slate-800 rounded-xl transition-all"
                  title="Delete Student"
                >
                  <Trash2 className="h-4.5 w-4.5" />
                </button>
              </>
            )}
            <button
              onClick={onClose}
              className="p-2 text-slate-450 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-purple-50 dark:hover:bg-slate-800 rounded-xl transition-all"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto p-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Column 1: Track Details & Completion state */}
          <div className="lg:col-span-1 space-y-6">
            <div className="p-5 bg-purple-50/30 dark:bg-slate-900/50 rounded-2xl border border-purple-100/50 dark:border-slate-800 space-y-4">
              <span className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest flex items-center gap-1.5">
                <BookOpen className="h-3.5 w-3.5 text-brand-500" />
                Assigned Track
              </span>
              <div>
                <h3 className="text-lg font-extrabold text-slate-900 dark:text-slate-100 leading-tight">
                  {track.title}
                </h3>
                <p className="text-xs font-semibold text-slate-400 dark:text-slate-500 mt-1">
                  Est. Completion Time: {track.estimatedTime}
                </p>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                {track.description}
              </p>

              {/* Progress Slider */}
              <div className="space-y-1">
                <div className="flex justify-between text-xs font-bold">
                  <span className="text-slate-450 dark:text-slate-500">Track Progress</span>
                  <span className="text-brand-650 dark:text-brand-450">{trackPercentage}%</span>
                </div>
                <div className="w-full bg-slate-100 dark:bg-slate-800 h-2.5 rounded-full overflow-hidden">
                  <div
                    className="bg-gradient-to-r from-brand-500 to-purple-600 h-full rounded-full transition-all duration-550 ease-out"
                    style={{ width: `${trackPercentage}%` }}
                  />
                </div>
                <p className="text-[10px] text-slate-400 dark:text-slate-500 font-semibold mt-1">
                  Completed {completedLessonsCount} of {totalLessonsCount} Lessons
                </p>
              </div>
            </div>

            {/* Completion Badge */}
            {student.status === "Completed" && (
              <div className="p-5 bg-gradient-to-br from-purple-500/10 to-indigo-500/10 border border-purple-300/30 dark:border-purple-800/30 rounded-2xl text-center space-y-3 flex flex-col items-center">
                <div className="p-3 bg-purple-100 dark:bg-purple-950/60 rounded-full animate-float">
                  <Award className="h-10 w-10 text-purple-600 dark:text-purple-400" />
                </div>
                <h4 className="font-extrabold text-slate-900 dark:text-slate-100 leading-none">
                  Completion Awarded!
                </h4>
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  {student.name} has successfully satisfied all learning modules in the {track.title} track.
                </p>
                <div className="text-[10px] uppercase font-bold tracking-widest text-purple-600 dark:text-purple-400 px-3 py-1 rounded bg-purple-100/60 dark:bg-purple-950/50">
                  Badge: #FE-{student.id.split("-")[1] || "0921"}
                </div>
              </div>
            )}

            {/* Interest Tags */}
            <div className="space-y-2">
              <h4 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">
                Student Interests
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {student.interests.map((interest, i) => (
                  <span
                    key={i}
                    className="text-[11px] font-semibold px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-350"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Column 2 & 3: Sequential Modules Unlock Logic */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-sm font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest flex items-center gap-1.5">
              <span>Course Roadmap & Sequential Progression</span>
              <span className="normal-case text-[10px] text-brand-650 bg-brand-50 px-2 py-0.5 rounded-full dark:bg-brand-950/40 font-semibold">
                Auto-Unlock Active
              </span>
            </h3>

            <div className="space-y-4">
              {modulesWithLockStatus.map((m, mIdx) => (
                <div
                  key={m.id}
                  className={`border rounded-2xl p-4 transition-all duration-305 ${
                    m.isUnlocked
                      ? "bg-white dark:bg-slate-900 border-purple-100 dark:border-slate-800 shadow-sm"
                      : "bg-slate-50/55 dark:bg-slate-900/20 border-slate-200 dark:border-slate-800 opacity-60"
                  }`}
                >
                  {/* Module Title Section */}
                  <div className="flex justify-between items-start gap-3">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className={`text-[10px] font-bold tracking-widest uppercase ${m.isUnlocked ? "text-brand-600 dark:text-brand-400" : "text-slate-400"}`}>
                          Module 0{mIdx + 1}
                        </span>
                        {m.isUnlocked ? (
                          <span className="flex items-center text-[10px] font-bold text-emerald-600 dark:text-emerald-450 bg-emerald-50 dark:bg-emerald-950/40 px-2 py-0.5 rounded">
                            <Unlock className="h-2.5 w-2.5 mr-1" /> Unlocked
                          </span>
                        ) : (
                          <span className="flex items-center text-[10px] font-bold text-slate-400 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded">
                            <Lock className="h-2.5 w-2.5 mr-1" /> Locked
                          </span>
                        )}
                      </div>
                      <h4 className={`text-base font-extrabold tracking-tight ${m.isUnlocked ? "text-slate-900 dark:text-slate-100" : "text-slate-450 dark:text-slate-500"}`}>
                        {m.title}
                      </h4>
                    </div>

                    {/* Module Progress Circle or Badge */}
                    {m.isUnlocked && (
                      <span className="text-xs font-bold text-brand-600 dark:text-brand-400 bg-brand-50 dark:bg-brand-950/30 px-2.5 py-1 rounded-xl">
                        {m.percentage}%
                      </span>
                    )}
                  </div>

                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                    {m.description}
                  </p>

                  {/* Lessons list inside this module */}
                  <div className="mt-4 space-y-2.5">
                    {m.lessons.map((lesson) => {
                      const isCompleted = student.completedLessons.includes(lesson.id);
                      const isUnlocked = isLessonUnlocked(lesson.id, m.isUnlocked);
                      
                      return (
                        <div
                          key={lesson.id}
                          className={`flex items-center justify-between p-2.5 rounded-xl border transition-all duration-150 ${
                            isCompleted
                              ? "bg-emerald-50/35 dark:bg-emerald-950/10 border-emerald-100/50 dark:border-emerald-900/30"
                              : isUnlocked
                              ? "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-brand-300 dark:hover:border-slate-700"
                              : "bg-slate-100/30 dark:bg-slate-900/10 border-transparent text-slate-400"
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <button
                              disabled={!isUnlocked}
                              onClick={() => toggleLessonCompletion(student.id, lesson.id, !isCompleted)}
                              className={`rounded-lg transition-colors p-0.5 ${
                                !isUnlocked
                                  ? "text-slate-300 dark:text-slate-700 cursor-not-allowed"
                                  : isCompleted
                                  ? "text-emerald-500 hover:text-emerald-600 dark:text-emerald-450"
                                  : "text-slate-400 hover:text-brand-500 dark:hover:text-brand-450"
                              }`}
                            >
                              {isCompleted ? (
                                <CheckCircle2 className="h-5 w-5 fill-current text-white dark:text-slate-900 stroke-emerald-500" />
                              ) : (
                                <Circle className="h-5 w-5" />
                              )}
                            </button>
                            <span className={`text-xs font-semibold ${isCompleted ? "line-through text-slate-400 dark:text-slate-500" : isUnlocked ? "text-slate-700 dark:text-slate-300" : "text-slate-450"}`}>
                              {lesson.title}
                            </span>
                          </div>
                          <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 pr-1 shrink-0">
                            {lesson.duration}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

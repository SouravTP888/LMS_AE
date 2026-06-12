import { useState } from "react";
import { UserPlus, Layers, Unlock, CheckCircle, TrendingUp, Sparkles, Award } from "lucide-react";

export const FlowDiagram = () => {
  const [activeStep, setActiveStep] = useState(null);

  const steps = [
    {
      id: 1,
      title: "Student Enrolled",
      desc: "Enrollment is registered through portal. Database triggers auto-creation of progress state record.",
      icon: <UserPlus className="h-6 w-6" />,
      color: "bg-blue-500 shadow-blue-500/20 text-white",
      border: "border-blue-200 dark:border-blue-900/40",
      accent: "text-blue-500",
    },
    {
      id: 2,
      title: "Track Assigned",
      desc: "Interest matching algorithm instantly scans keywords and auto-maps student to the corresponding learning track.",
      icon: <Layers className="h-6 w-6" />,
      color: "bg-indigo-500 shadow-indigo-500/20 text-white",
      border: "border-indigo-200 dark:border-indigo-900/40",
      accent: "text-indigo-500",
    },
    {
      id: 3,
      title: "Module 1 Unlocked",
      desc: "The intelligence layer initializes module locking. The first module and its first lesson are marked active.",
      icon: <Unlock className="h-6 w-6" />,
      color: "bg-amber-500 shadow-amber-500/20 text-white",
      border: "border-amber-200 dark:border-amber-900/40",
      accent: "text-amber-500",
    },
    {
      id: 4,
      title: "Lesson Completed",
      desc: "Student marks off lesson. Local storage updates and flags the lessonId in the student's completed array.",
      icon: <CheckCircle className="h-6 w-6" />,
      color: "bg-emerald-500 shadow-emerald-500/20 text-white",
      border: "border-emerald-200 dark:border-emerald-900/40",
      accent: "text-emerald-500",
    },
    {
      id: 5,
      title: "Progress Updated",
      desc: "Automation engine dynamically recalculates active module & total track completion percentages.",
      icon: <TrendingUp className="h-6 w-6" />,
      color: "bg-cyan-500 shadow-cyan-500/20 text-white",
      border: "border-cyan-200 dark:border-cyan-900/40",
      accent: "text-cyan-500",
    },
    {
      id: 6,
      title: "Next Module Unlocked",
      desc: "If all lessons in the active module are done, logic auto-unlocks Module 2, sending notification flags.",
      icon: <Sparkles className="h-6 w-6" />,
      color: "bg-purple-500 shadow-purple-500/20 text-white",
      border: "border-purple-200 dark:border-purple-900/40",
      accent: "text-purple-500",
    },
    {
      id: 7,
      title: "Track Completed",
      desc: "Once all track lessons are completed, status turns to 'Completed', and a digital badge is generated.",
      icon: <Award className="h-6 w-6" />,
      color: "bg-rose-500 shadow-rose-500/20 text-white",
      border: "border-rose-200 dark:border-rose-900/40",
      accent: "text-rose-500",
    }
  ];

  return (
    <div className="space-y-8">
      {/* Interactive steps wrapper */}
      <div className="relative flex flex-col xl:flex-row items-center justify-between gap-6 xl:gap-4 p-6 bg-purple-50/20 dark:bg-slate-900/25 border border-purple-100/50 dark:border-slate-800 rounded-3xl overflow-hidden">
        {/* Connection line background for desktop */}
        <div className="absolute hidden xl:block left-10 right-10 top-1/2 h-[3px] bg-purple-100 dark:bg-slate-800 -translate-y-1/2 z-0" />
        
        {/* Animated glowing connector */}
        <div className="absolute hidden xl:block left-10 right-10 top-1/2 h-[3px] bg-gradient-to-r from-blue-500 via-emerald-500 to-rose-500 -translate-y-1/2 z-0 opacity-60 animate-pulse-slow" />

        {steps.map((step, idx) => {
          const isHovered = activeStep === step.id;
          return (
            <div
              key={step.id}
              className="relative z-10 flex flex-row xl:flex-col items-center gap-4 xl:gap-3 w-full xl:w-36 group cursor-pointer"
              onMouseEnter={() => setActiveStep(step.id)}
              onMouseLeave={() => setActiveStep(null)}
            >
              {/* Connector for Mobile */}
              {idx > 0 && (
                <div className="absolute xl:hidden -top-6 left-6 h-6 w-0.5 border-l-2 border-dashed border-purple-200 dark:border-slate-800" />
              )}

              {/* Node Circle */}
              <div
                className={`p-3 rounded-2xl ${step.color} shadow-lg transition-all duration-300 transform group-hover:scale-110 group-hover:rotate-6 ${
                  isHovered ? "ring-4 ring-brand-300 dark:ring-brand-850" : ""
                }`}
              >
                {step.icon}
              </div>

              {/* Info text */}
              <div className="flex-1 xl:text-center">
                <h4 className="text-sm font-bold text-slate-800 dark:text-slate-200 group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">
                  {step.title}
                </h4>
                <span className="text-[10px] text-slate-400 dark:text-slate-500 font-semibold">
                  Step 0{step.id}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Dynamic Detail Card */}
      <div className="min-h-[100px] p-6 bg-white dark:bg-slate-900 border border-purple-100/50 dark:border-slate-800 rounded-3xl transition-all duration-300 relative overflow-hidden">
        {/* Decorative corner glow */}
        <div className="absolute -right-10 -bottom-10 w-24 h-24 bg-brand-500/10 rounded-full blur-xl" />
        
        {activeStep ? (
          (() => {
            const step = steps.find(s => s.id === activeStep);
            return (
              <div className="flex gap-4 items-start animate-page-transition-enter-active">
                <div className={`p-2.5 rounded-xl ${step.color.split(" ")[0]} text-white shrink-0`}>
                  {step.icon}
                </div>
                <div className="space-y-1.5">
                  <h3 className={`text-base font-extrabold ${step.accent}`}>
                    {step.title} &mdash; Details
                  </h3>
                  <p className="text-sm font-medium text-slate-600 dark:text-slate-400 leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </div>
            );
          })()
        ) : (
          <div className="flex items-center justify-center text-center py-2">
            <p className="text-sm font-semibold text-slate-400 dark:text-slate-500 animate-pulse-slow">
              Hover over any workflow card to inspect the automated logic trigger.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

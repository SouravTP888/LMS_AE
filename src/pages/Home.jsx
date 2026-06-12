import { Link } from "react-router-dom";
import { Cpu, Zap, Lock, ShieldCheck, Award, ArrowRight } from "lucide-react";

export const Home = () => {
  return (
    <div className="space-y-20 pb-16 animate-page-transition-enter-active">
      {/* Hero Section */}
      <section className="relative flex flex-col items-center text-center max-w-4xl mx-auto space-y-6 pt-8">
        {/* Glowing badge */}
        <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-brand-100 dark:bg-brand-950/40 text-brand-700 dark:text-brand-350 border border-brand-200/50 dark:border-brand-900/40 text-xs font-bold uppercase tracking-wider">
          <Zap className="h-3.5 w-3.5 fill-current" />
          <span>v1.0 Production-Ready Release</span>
        </div>

        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight leading-tight text-slate-900 dark:text-slate-100">
          Intelligent Learning Track <br />
          <span className="bg-gradient-to-r from-brand-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent">
            Automation Engine
          </span>
        </h1>

        <p className="text-lg md:text-xl font-medium text-slate-550 dark:text-slate-400 max-w-2xl leading-relaxed">
          Remove manual overhead. Automatically assign tracks by student interest, enforce sequential module unlocks, and track lessons progress in real time.
        </p>

        {/* Call-to-Actions */}
        <div className="flex flex-wrap gap-4 justify-center pt-4">
          <Link
            to="/dashboard"
            className="flex items-center gap-2 px-6 py-3.5 text-sm font-bold bg-brand-600 hover:bg-brand-700 text-white rounded-2xl shadow-lg shadow-brand-500/25 transform hover:-translate-y-0.5 transition-all"
          >
            <span>Launch Dashboard</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            to="/automation"
            className="flex items-center gap-2 px-6 py-3.5 text-sm font-bold bg-white hover:bg-slate-50 dark:bg-slate-900 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200 border border-purple-100 dark:border-slate-800 rounded-2xl shadow-sm transform hover:-translate-y-0.5 transition-all"
          >
            <Cpu className="h-4 w-4 text-purple-650" />
            <span>Simulate Sandbox</span>
          </Link>
        </div>

        {/* Decorative elements */}
        <div className="absolute top-1/2 -left-1/4 w-72 h-72 bg-brand-400/10 rounded-full blur-3xl -z-10" />
        <div className="absolute top-1/3 -right-1/4 w-72 h-72 bg-purple-500/10 rounded-full blur-3xl -z-10" />
      </section>

      {/* Feature Highlights Grid */}
      <section className="space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <h2 className="text-3xl font-extrabold text-slate-900 dark:text-slate-100 tracking-tight">
            Built-in Automation Mechanics
          </h2>
          <p className="text-sm font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-widest">
            Core intelligence layers of the LMS dashboard
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Card 1: Interest Assigner */}
          <div className="bg-white dark:bg-slate-900 border border-purple-100/60 dark:border-slate-800 rounded-3xl p-6 shadow-sm hover:shadow-md transition-all duration-300 group">
            <div className="p-3 bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-450 rounded-2xl w-fit group-hover:scale-110 transition-transform duration-300">
              <Zap className="h-6 w-6" />
            </div>
            <h3 className="text-lg font-extrabold text-slate-900 dark:text-slate-100 mt-4">
              Interest Track Matching
            </h3>
            <p className="text-sm font-medium text-slate-550 dark:text-slate-400 mt-2 leading-relaxed">
              Auto-scans student preferences during registration. Evaluates overlapping keywords and assigns Frontend, Backend, or ML tracks instantly.
            </p>
          </div>

          {/* Card 2: Sequential Unlock */}
          <div className="bg-white dark:bg-slate-900 border border-purple-100/60 dark:border-slate-800 rounded-3xl p-6 shadow-sm hover:shadow-md transition-all duration-300 group">
            <div className="p-3 bg-amber-50 dark:bg-amber-950/60 text-amber-600 dark:text-amber-450 rounded-2xl w-fit group-hover:scale-110 transition-transform duration-300">
              <Lock className="h-6 w-6" />
            </div>
            <h3 className="text-lg font-extrabold text-slate-900 dark:text-slate-100 mt-4">
              Sequential Module Lock
            </h3>
            <p className="text-sm font-medium text-slate-550 dark:text-slate-400 mt-2 leading-relaxed">
              Maintains academic integrity. Students are restricted from skipping content; subsequent modules remain fully locked until active ones hit 100%.
            </p>
          </div>

          {/* Card 3: Award generation */}
          <div className="bg-white dark:bg-slate-900 border border-purple-100/60 dark:border-slate-800 rounded-3xl p-6 shadow-sm hover:shadow-md transition-all duration-300 group">
            <div className="p-3 bg-purple-50 dark:bg-purple-950/60 text-purple-600 dark:text-purple-450 rounded-2xl w-fit group-hover:scale-110 transition-transform duration-300">
              <Award className="h-6 w-6" />
            </div>
            <h3 className="text-lg font-extrabold text-slate-900 dark:text-slate-100 mt-4">
              Badge & Progress Analytics
            </h3>
            <p className="text-sm font-medium text-slate-550 dark:text-slate-400 mt-2 leading-relaxed">
              Completing all lessons flags the student status as Completed, awards a unique serial badge, and cascades the success into analytics.
            </p>
          </div>
        </div>
      </section>

      {/* LMS Overview Section */}
      <section className="bg-gradient-to-br from-brand-600 to-purple-700 text-white rounded-3xl p-8 md:p-12 relative overflow-hidden shadow-xl">
        {/* Background glow overlay */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.12),transparent)] pointer-events-none" />
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <div className="space-y-6">
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight leading-tight">
              A Complete Sandbox for LMS Developers
            </h2>
            <p className="text-brand-100 font-medium leading-relaxed text-sm md:text-base">
              Use this dashboard to mock, edit, and experiment with course unlocking mechanics. In the Automation Sandbox, watch how background checks process lesson toggles, trigger real-time toasts, and write transaction logs on the fly.
            </p>
            <div className="flex flex-col gap-3 font-semibold text-xs">
              <div className="flex items-center gap-2 text-brand-50">
                <ShieldCheck className="h-5 w-5 text-brand-200" />
                <span>Local Storage Persistence & Dark Mode Toggle</span>
              </div>
              <div className="flex items-center gap-2 text-brand-50">
                <ShieldCheck className="h-5 w-5 text-brand-200" />
                <span>Responsive Design & Interactive Chart Integrations</span>
              </div>
            </div>
          </div>
          <div className="bg-white/10 backdrop-blur-md rounded-2xl border border-white/10 p-6 flex flex-col justify-between h-fit space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-xs font-bold uppercase tracking-widest text-brand-200">
                Live Simulator Panel
              </span>
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-ping" />
            </div>
            <p className="text-sm leading-relaxed text-slate-100 font-medium">
              We preloaded **50 students** with randomized course completion rates. Trigger a random completion simulation to watch the cascade algorithm run live.
            </p>
            <Link
              to="/automation"
              className="text-center py-3 px-6 bg-white hover:bg-slate-50 text-brand-700 text-xs font-extrabold uppercase rounded-xl transition-all shadow-md shadow-brand-900/10"
            >
              Open Automation Sandbox
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

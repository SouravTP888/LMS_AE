import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { useLms } from "../hooks/useLms";
import { ToastContainer } from "./Toast";
import {
  LayoutDashboard,
  Users,
  Layers,
  Cpu,
  Info,
  Home,
  Sun,
  Moon,
  Menu,
  X,
  Play,
  RotateCcw
} from "lucide-react";

export const Layout = ({ children }) => {
  const { theme, toggleTheme, simulateEnrollment, simulateRandomLessonCompletion, clearAllData } = useLms();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { name: "Home", path: "/", icon: <Home className="h-5 w-5" /> },
    { name: "Dashboard", path: "/dashboard", icon: <LayoutDashboard className="h-5 w-5" /> },
    { name: "Students", path: "/students", icon: <Users className="h-5 w-5" /> },
    { name: "Learning Tracks", path: "/tracks", icon: <Layers className="h-5 w-5" /> },
    { name: "Automation Engine", path: "/automation", icon: <Cpu className="h-5 w-5" /> },
    { name: "System Architecture", path: "/about", icon: <Info className="h-5 w-5" /> },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-brand-50/50 dark:bg-slate-950 text-slate-800 dark:text-slate-200 transition-colors duration-300">
      {/* Top Header for Mobile */}
      <header className="lg:hidden flex items-center justify-between px-6 py-4 bg-white dark:bg-slate-900 border-b border-purple-100 dark:border-slate-800 shadow-sm">
        <Link to="/" className="flex items-center gap-2">
          <div className="bg-brand-600 text-white p-2 rounded-xl shadow-md">
            <Cpu className="h-5 w-5 animate-pulse" />
          </div>
          <span className="font-extrabold text-xl tracking-tight bg-gradient-to-r from-brand-600 to-purple-600 bg-clip-text text-transparent">
            TrackLMS
          </span>
        </Link>
        <div className="flex items-center gap-2">
          <button
            onClick={toggleTheme}
            className="p-2 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-colors"
          >
            {theme === "light" ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-colors"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </header>

      {/* Main Wrapper */}
      <div className="flex flex-1 relative">
        {/* Sidebar for Desktop */}
        <aside className="hidden lg:flex flex-col w-72 bg-white dark:bg-slate-900 border-r border-purple-100 dark:border-slate-800 shrink-0 sticky top-0 h-screen p-6">
          <Link to="/" className="flex items-center gap-3 mb-8 px-2">
            <div className="bg-brand-600 text-white p-2.5 rounded-xl shadow-md shadow-brand-500/20">
              <Cpu className="h-6 w-6 animate-pulse" />
            </div>
            <div className="flex flex-col">
              <span className="font-extrabold text-xl tracking-tight leading-none bg-gradient-to-r from-brand-600 to-purple-600 bg-clip-text text-transparent">
                TrackLMS
              </span>
              <span className="text-xs text-slate-400 dark:text-slate-500 font-semibold tracking-wider uppercase mt-1">
                Automation Engine
              </span>
            </div>
          </Link>

          {/* Navigation Links */}
          <nav className="flex-1 space-y-1.5">
            {navItems.map((item) => (
              <NavLink
                key={item.name}
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all duration-200 group ${
                    isActive
                      ? "bg-brand-500 text-white shadow-md shadow-brand-500/25 scale-[1.02]"
                      : "text-slate-600 dark:text-slate-400 hover:bg-brand-50 dark:hover:bg-slate-800/60 hover:text-brand-600 dark:hover:text-brand-400"
                  }`
                }
              >
                {item.icon}
                <span>{item.name}</span>
              </NavLink>
            ))}
          </nav>

          {/* Sandbox Controls panel at sidebar bottom */}
          <div className="p-4 bg-brand-50/70 dark:bg-slate-800/40 rounded-2xl border border-purple-100/50 dark:border-slate-800 mb-6">
            <h4 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest mb-3">
              Automation Sandbox
            </h4>
            <div className="space-y-2">
              <button
                onClick={simulateEnrollment}
                className="w-full flex items-center gap-2 px-3 py-2 text-xs font-semibold text-brand-700 dark:text-brand-300 bg-brand-100/60 hover:bg-brand-200/50 dark:bg-brand-950/40 dark:hover:bg-brand-900/40 rounded-lg transition-colors text-left"
              >
                <Play className="h-3 w-3 fill-current" />
                <span>Simulate Enroll</span>
              </button>
              <button
                onClick={simulateRandomLessonCompletion}
                className="w-full flex items-center gap-2 px-3 py-2 text-xs font-semibold text-emerald-700 dark:text-emerald-300 bg-emerald-100/60 hover:bg-emerald-200/50 dark:bg-emerald-950/40 dark:hover:bg-emerald-900/40 rounded-lg transition-colors text-left"
              >
                <Play className="h-3 w-3 fill-current" />
                <span>Complete Lesson</span>
              </button>
              <button
                onClick={clearAllData}
                className="w-full flex items-center gap-2 px-3 py-2 text-xs font-semibold text-rose-700 dark:text-rose-300 bg-rose-100/60 hover:bg-rose-200/50 dark:bg-rose-950/40 dark:hover:bg-rose-900/40 rounded-lg transition-colors text-left"
              >
                <RotateCcw className="h-3 w-3" />
                <span>Reset Database</span>
              </button>
            </div>
          </div>

          {/* Theme switcher */}
          <div className="pt-4 border-t border-purple-100 dark:border-slate-800 flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400 dark:text-slate-500">
              Appearance
            </span>
            <button
              onClick={toggleTheme}
              className="flex items-center gap-2 p-2 px-3 text-xs font-semibold bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 rounded-xl transition-all"
            >
              {theme === "light" ? (
                <>
                  <Moon className="h-4 w-4 text-purple-600" />
                  <span>Dark</span>
                </>
              ) : (
                <>
                  <Sun className="h-4 w-4 text-amber-500" />
                  <span>Light</span>
                </>
              )}
            </button>
          </div>
        </aside>

        {/* Mobile Navigation Menu Panel */}
        {mobileMenuOpen && (
          <div className="lg:hidden fixed inset-0 z-40 bg-slate-900/50 backdrop-blur-sm" onClick={() => setMobileMenuOpen(false)}>
            <div
              className="absolute left-0 top-0 bottom-0 w-64 bg-white dark:bg-slate-900 p-6 flex flex-col border-r border-purple-100 dark:border-slate-800"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-8">
                <span className="font-extrabold text-lg text-brand-600 dark:text-brand-400">Navigation</span>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-1 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <nav className="flex-1 space-y-2">
                {navItems.map((item) => (
                  <NavLink
                    key={item.name}
                    to={item.path}
                    onClick={() => setMobileMenuOpen(false)}
                    className={({ isActive }) =>
                      `flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 ${
                        isActive
                          ? "bg-brand-500 text-white shadow-md shadow-brand-500/25"
                          : "text-slate-600 dark:text-slate-400 hover:bg-brand-50 dark:hover:bg-slate-800"
                      }`
                    }
                  >
                    {item.icon}
                    <span>{item.name}</span>
                  </NavLink>
                ))}
              </nav>

              <div className="p-4 bg-brand-50 dark:bg-slate-800 rounded-xl mt-6">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Sandbox</h4>
                <div className="space-y-1.5">
                  <button
                    onClick={() => { simulateEnrollment(); setMobileMenuOpen(false); }}
                    className="w-full text-left py-1 text-xs text-brand-700 dark:text-brand-300 font-semibold"
                  >
                    + Simulate Enroll
                  </button>
                  <button
                    onClick={() => { simulateRandomLessonCompletion(); setMobileMenuOpen(false); }}
                    className="w-full text-left py-1 text-xs text-emerald-700 dark:text-emerald-300 font-semibold"
                  >
                    + Complete Lesson
                  </button>
                  <button
                    onClick={() => { clearAllData(); setMobileMenuOpen(false); }}
                    className="w-full text-left py-1 text-xs text-rose-700 dark:text-rose-300 font-semibold"
                  >
                    + Reset Database
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Content Area */}
        <main className="flex-1 flex flex-col min-w-0 overflow-y-auto max-h-screen">
          <div className="flex-1 p-6 md:p-10 max-w-7xl w-full mx-auto">
            {children}
          </div>

          <footer className="py-6 border-t border-purple-100/50 dark:border-slate-800 text-center text-xs text-slate-400 dark:text-slate-500">
            <p>© 2026 Track-Based LMS Automation Engine. All Rights Reserved. Built with React, Tailwind CSS, & Recharts.</p>
          </footer>
        </main>
      </div>

      {/* Global Toast Notification Portal */}
      <ToastContainer />
    </div>
  );
};

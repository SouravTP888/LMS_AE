import { useState } from "react";
import { useLms } from "../hooks/useLms";
import { StudentModal } from "../components/StudentModal";
import { exportStudentsToCSV } from "../utils/csvExporter";
import { EmptyState } from "../components/Loader";
import {
  Search,
  Plus,
  Download,
  Mail,
  SlidersHorizontal,
  ChevronRight,
  X
} from "lucide-react";

export const Students = () => {
  const { students, tracks, addStudent } = useLms();
  const [selectedStudent, setSelectedStudent] = useState(null);
  
  // Search & Filters
  const [search, setSearch] = useState("");
  const [trackFilter, setTrackFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  
  // Form states for Add Student modal
  const [showAddForm, setShowAddForm] = useState(false);
  const [newName, setNewName] = useState("");
  const [newEmail, setNewEmail] = useState("");
  const [newStatus, setNewStatus] = useState("Active");
  const [selectedInterests, setSelectedInterests] = useState([]);

  const interestOptions = [
    "HTML/CSS", "JavaScript", "React", "UI/UX", "Web Design",
    "Node.js", "Databases", "APIs", "Server Security", "PostgreSQL",
    "Full Stack", "MERN Stack", "Vite", "Docker", "CI/CD",
    "Python", "Pandas", "Statistics", "Data Visualisation",
    "Neural Networks", "Deep Learning", "PyTorch", "Transformers"
  ];

  const handleInterestToggle = (interest) => {
    if (selectedInterests.includes(interest)) {
      setSelectedInterests(prev => prev.filter(i => i !== interest));
    } else {
      setSelectedInterests(prev => [...prev, interest]);
    }
  };

  const handleAddStudentSubmit = (e) => {
    e.preventDefault();
    if (selectedInterests.length === 0) {
      alert("Please select at least one interest to enable track auto-assignment.");
      return;
    }
    addStudent({
      name: newName,
      email: newEmail,
      status: newStatus,
      interests: selectedInterests
    });
    // Reset form
    setNewName("");
    setNewEmail("");
    setNewStatus("Active");
    setSelectedInterests([]);
    setShowAddForm(false);
  };

  // Filter student list
  const filteredStudents = students.filter(student => {
    const matchesSearch = student.name.toLowerCase().includes(search.toLowerCase()) || 
                          student.email.toLowerCase().includes(search.toLowerCase());
    
    const matchesTrack = trackFilter === "all" || student.trackId === trackFilter;
    const matchesStatus = statusFilter === "all" || student.status === statusFilter;
    
    return matchesSearch && matchesTrack && matchesStatus;
  });

  const getStatusBadgeClass = (status) => {
    switch (status) {
      case "Completed":
        return "bg-purple-50 text-purple-700 border-purple-100 dark:bg-purple-950/40 dark:text-purple-300 dark:border-purple-900/30";
      case "Paused":
        return "bg-amber-50 text-amber-700 border-amber-100 dark:bg-amber-950/40 dark:text-amber-300 dark:border-amber-900/30";
      default:
        return "bg-emerald-50 text-emerald-700 border-emerald-100 dark:bg-emerald-950/40 dark:text-emerald-300 dark:border-emerald-900/30";
    }
  };

  // Get track completion details helper
  const getStudentProgressDetails = (student) => {
    const track = tracks.find(t => t.id === student.trackId);
    if (!track) return { percent: 0, text: "" };
    
    const total = track.modules.flatMap(m => m.lessons).length;
    const completed = student.completedLessons.length;
    const percent = total > 0 ? Math.round((completed / total) * 100) : 0;
    
    // Active module name
    const activeMod = track.modules.find(m => m.id === student.currentModuleId);
    const modTitle = activeMod ? activeMod.title : "N/A";
    
    return { percent, modTitle };
  };

  return (
    <div className="space-y-8 pb-10 animate-page-transition-enter-active">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 dark:text-slate-100 tracking-tight my-0">
            Student Directory
          </h1>
          <p className="text-sm font-semibold text-slate-450 dark:text-slate-500 uppercase tracking-widest mt-1">
            Enroll and oversee active student tracks
          </p>
        </div>

        {/* Header Actions */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => exportStudentsToCSV(filteredStudents)}
            className="flex items-center gap-2 px-4 py-2.5 text-xs font-bold bg-white hover:bg-slate-50 dark:bg-slate-900 dark:hover:bg-slate-800 border border-purple-100 dark:border-slate-850 rounded-xl shadow-sm text-slate-700 dark:text-slate-200 transition-all shrink-0"
          >
            <Download className="h-4 w-4 text-brand-600" />
            <span className="hidden md:inline">Export CSV</span>
          </button>
          <button
            onClick={() => setShowAddForm(true)}
            className="flex items-center gap-2 px-4 py-2.5 text-xs font-bold bg-brand-600 hover:bg-brand-700 text-white rounded-xl shadow-md shadow-brand-500/15 transition-all shrink-0"
          >
            <Plus className="h-4 w-4" />
            <span>Add Student</span>
          </button>
        </div>
      </div>

      {/* Search and Filters panel */}
      <div className="bg-white dark:bg-slate-900 border border-purple-100/50 dark:border-slate-800 rounded-3xl p-5 shadow-sm space-y-4">
        <div className="flex flex-col md:flex-row gap-4">
          {/* Search bar */}
          <div className="flex-1 relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search students by name or email..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 text-sm bg-purple-50/20 dark:bg-slate-950 border border-purple-100/55 dark:border-slate-850 rounded-2xl focus:outline-none focus:ring-2 focus:ring-brand-500 text-slate-800 dark:text-slate-200"
            />
          </div>

          {/* Filters */}
          <div className="flex flex-wrap gap-3">
            {/* Filter by track */}
            <div className="flex items-center gap-2">
              <SlidersHorizontal className="h-3.5 w-3.5 text-slate-400" />
              <select
                value={trackFilter}
                onChange={(e) => setTrackFilter(e.target.value)}
                className="px-3 py-2 text-xs font-bold bg-purple-50/20 dark:bg-slate-950 border border-purple-100/55 dark:border-slate-850 rounded-xl text-slate-600 dark:text-slate-350 focus:outline-none focus:ring-2 focus:ring-brand-500"
              >
                <option value="all">All Tracks</option>
                {tracks.map(t => (
                  <option key={t.id} value={t.id}>{t.title}</option>
                ))}
              </select>
            </div>

            {/* Filter by status */}
            <div>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-3 py-2 text-xs font-bold bg-purple-50/20 dark:bg-slate-950 border border-purple-100/55 dark:border-slate-850 rounded-xl text-slate-600 dark:text-slate-350 focus:outline-none focus:ring-2 focus:ring-brand-500"
              >
                <option value="all">All Statuses</option>
                <option value="Active">Active</option>
                <option value="Paused">Paused</option>
                <option value="Completed">Completed</option>
              </select>
            </div>
          </div>
        </div>

        {/* Counter of results */}
        <div className="text-xs font-semibold text-slate-400 dark:text-slate-500">
          Showing {filteredStudents.length} of {students.length} students
        </div>
      </div>

      {/* Students Listing Grid/Table */}
      {filteredStudents.length === 0 ? (
        <EmptyState />
      ) : (
        <div className="bg-white dark:bg-slate-900 border border-purple-100/50 dark:border-slate-800 rounded-3xl overflow-hidden shadow-sm">
          {/* Table for larger screens */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-brand-50/25 dark:bg-slate-900/40 border-b border-purple-100/50 dark:border-slate-850">
                  <th className="p-4 px-6 text-xs font-bold text-slate-450 dark:text-slate-500 uppercase tracking-widest">
                    Student Info
                  </th>
                  <th className="p-4 px-6 text-xs font-bold text-slate-450 dark:text-slate-500 uppercase tracking-widest">
                    Assigned Track
                  </th>
                  <th className="p-4 px-6 text-xs font-bold text-slate-450 dark:text-slate-500 uppercase tracking-widest">
                    Progress
                  </th>
                  <th className="p-4 px-6 text-xs font-bold text-slate-450 dark:text-slate-500 uppercase tracking-widest">
                    Status
                  </th>
                  <th className="p-4 px-6 text-xs font-bold text-slate-450 dark:text-slate-500 uppercase tracking-widest text-right">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-purple-100/30 dark:divide-slate-850">
                {filteredStudents.map(student => {
                  const track = tracks.find(t => t.id === student.trackId);
                  const { percent, modTitle } = getStudentProgressDetails(student);
                  
                  return (
                    <tr
                      key={student.id}
                      className="hover:bg-purple-50/10 dark:hover:bg-slate-850/20 transition-colors group cursor-pointer"
                      onClick={() => setSelectedStudent(student)}
                    >
                      {/* Student Info */}
                      <td className="p-4 px-6">
                        <div className="space-y-0.5">
                          <p className="font-extrabold text-sm text-slate-900 dark:text-slate-100 group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">
                            {student.name}
                          </p>
                          <div className="flex items-center gap-1.5 text-xs text-slate-400 dark:text-slate-550 font-medium">
                            <Mail className="h-3 w-3" />
                            <span>{student.email}</span>
                          </div>
                        </div>
                      </td>

                      {/* Assigned Track */}
                      <td className="p-4 px-6">
                        <div className="space-y-0.5">
                          <p className="font-bold text-sm text-slate-850 dark:text-slate-200">
                            {track?.title || student.trackId}
                          </p>
                          <p className="text-[10px] text-slate-400 dark:text-slate-550 font-bold uppercase tracking-wider">
                            Active Mod: {modTitle.length > 28 ? `${modTitle.substring(0, 28)}...` : modTitle}
                          </p>
                        </div>
                      </td>

                      {/* Progress slider bar */}
                      <td className="p-4 px-6 w-64">
                        <div className="space-y-1">
                          <div className="flex justify-between items-center text-xs">
                            <span className="font-semibold text-slate-400 dark:text-slate-500">Track percent</span>
                            <span className="font-bold text-brand-650 dark:text-brand-450">{percent}%</span>
                          </div>
                          <div className="w-full bg-slate-100 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
                            <div
                              className="bg-gradient-to-r from-brand-500 to-purple-600 h-full rounded-full transition-all duration-300"
                              style={{ width: `${percent}%` }}
                            />
                          </div>
                        </div>
                      </td>

                      {/* Status */}
                      <td className="p-4 px-6">
                        <span className={`text-xs font-bold px-2.5 py-1 rounded-full border ${getStatusBadgeClass(student.status)}`}>
                          {student.status}
                        </span>
                      </td>

                      {/* Actions */}
                      <td className="p-4 px-6 text-right" onClick={(e) => e.stopPropagation()}>
                        <div className="flex justify-end gap-2">
                          <button
                            onClick={() => setSelectedStudent(student)}
                            className="p-1.5 text-slate-400 hover:text-brand-650 dark:hover:text-brand-400 hover:bg-purple-50 dark:hover:bg-slate-800 rounded-lg transition-all"
                            title="Inspect Details"
                          >
                            <ChevronRight className="h-4.5 w-4.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Cards for mobile screens */}
          <div className="grid grid-cols-1 gap-4 p-4 md:hidden">
            {filteredStudents.map(student => {
              const track = tracks.find(t => t.id === student.trackId);
              const { percent } = getStudentProgressDetails(student);
              
              return (
                <div
                  key={student.id}
                  onClick={() => setSelectedStudent(student)}
                  className="p-4 border border-purple-100/50 dark:border-slate-800 rounded-2xl space-y-4 hover:border-brand-350 dark:hover:border-slate-700 bg-white dark:bg-slate-900 cursor-pointer"
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-bold text-sm text-slate-900 dark:text-slate-100">
                        {student.name}
                      </h4>
                      <p className="text-xs text-slate-400 dark:text-slate-500">{student.email}</p>
                    </div>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${getStatusBadgeClass(student.status)}`}>
                      {student.status}
                    </span>
                  </div>

                  <div className="space-y-1">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                      {track?.title}
                    </span>
                    <div className="flex justify-between text-xs font-bold">
                      <span className="text-slate-450">Track Completion</span>
                      <span>{percent}%</span>
                    </div>
                    <div className="w-full bg-slate-100 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden">
                      <div className="bg-brand-500 h-full rounded-full" style={{ width: `${percent}%` }} />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Add Student Slide-out or Dialog */}
      {showAddForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 backdrop-blur-sm p-4 overflow-y-auto">
          <div className="bg-white dark:bg-slate-900 border border-purple-100 dark:border-slate-800 rounded-3xl w-full max-w-xl shadow-2xl overflow-hidden animate-page-transition-enter-active">
            <div className="flex justify-between items-center p-6 border-b border-purple-100/50 dark:border-slate-850">
              <h3 className="text-lg font-extrabold text-slate-900 dark:text-slate-100">
                Enroll New Student
              </h3>
              <button
                onClick={() => setShowAddForm(false)}
                className="p-1 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 hover:text-slate-650"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleAddStudentSubmit} className="p-6 space-y-6">
              <div className="space-y-4">
                {/* Name */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">
                    Full Name
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Enter student's first and last name"
                    value={newName}
                    onChange={(e) => setNewName(e.target.value)}
                    className="w-full px-3 py-2 text-sm border border-purple-100 dark:border-slate-800 bg-purple-50/20 dark:bg-slate-950 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500 text-slate-800 dark:text-slate-200"
                  />
                </div>

                {/* Email */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="student@university.edu"
                    value={newEmail}
                    onChange={(e) => setNewEmail(e.target.value)}
                    className="w-full px-3 py-2 text-sm border border-purple-100 dark:border-slate-800 bg-purple-50/20 dark:bg-slate-950 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500 text-slate-800 dark:text-slate-200"
                  />
                </div>

                {/* Status */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">
                    Initial Status
                  </label>
                  <select
                    value={newStatus}
                    onChange={(e) => setNewStatus(e.target.value)}
                    className="w-full px-3 py-2 text-sm border border-purple-100 dark:border-slate-800 bg-purple-50/20 dark:bg-slate-950 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500 text-slate-700 dark:text-slate-250"
                  >
                    <option value="Active">Active</option>
                    <option value="Paused">Paused</option>
                  </select>
                </div>

                {/* Interests checkboxes (matching algorithm) */}
                <div className="space-y-2">
                  <div className="flex flex-col">
                    <label className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest">
                      Interests Checklist
                    </label>
                    <span className="text-[10px] text-brand-650 dark:text-brand-450 font-semibold mt-0.5">
                      The engine auto-assigns the track matching most selections
                    </span>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 max-h-[160px] overflow-y-auto p-2 border border-purple-50 dark:border-slate-850 rounded-xl bg-purple-50/10 dark:bg-slate-950/20">
                    {interestOptions.map((interest) => {
                      const isChecked = selectedInterests.includes(interest);
                      return (
                        <label
                          key={interest}
                          className={`flex items-center gap-2 px-2.5 py-1.5 rounded-lg border text-xs font-semibold cursor-pointer select-none transition-all ${
                            isChecked
                              ? "bg-brand-50 border-brand-300 text-brand-700 dark:bg-brand-950/50 dark:border-brand-850 dark:text-brand-300"
                              : "bg-white border-slate-200 dark:bg-slate-900 dark:border-slate-800 text-slate-500 dark:text-slate-400"
                          }`}
                        >
                          <input
                            type="checkbox"
                            className="sr-only"
                            checked={isChecked}
                            onChange={() => handleInterestToggle(interest)}
                          />
                          <span>{interest}</span>
                        </label>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Submit Buttons */}
              <div className="flex gap-3 justify-end pt-4 border-t border-purple-100/50 dark:border-slate-850">
                <button
                  type="button"
                  onClick={() => setShowAddForm(false)}
                  className="px-4 py-2 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-xl text-xs font-bold transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-brand-600 hover:bg-brand-700 text-white rounded-xl text-xs font-bold shadow-md shadow-brand-500/15 transition-colors"
                >
                  Enroll & Assign
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Render selected student modal console */}
      {selectedStudent && (
        <StudentModal
          student={students.find(s => s.id === selectedStudent.id) || selectedStudent}
          onClose={() => setSelectedStudent(null)}
        />
      )}
    </div>
  );
};

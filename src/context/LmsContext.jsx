import { useState, useEffect } from "react";
import { tracks } from "../data/tracksData";
import { getInitialStudents } from "../data/mockStudents";
import { matchTrackByInterests } from "../utils/trackMatcher";
import { LmsContext } from "./context";

// Declared outside to satisfy React 19 compiler purity rule
const generateToastId = () => {
  return Date.now().toString() + Math.random().toString().substr(2, 5);
};

export const LmsProvider = ({ children }) => {
  // 1. Theme state
  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem("lms-theme");
    if (savedTheme) return savedTheme;
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  });

  // 2. Students state
  const [students, setStudents] = useState(() => {
    const saved = localStorage.getItem("lms-students");
    if (saved) return JSON.parse(saved);
    return getInitialStudents();
  });

  // 3. Activity Logs state
  const [logs, setLogs] = useState(() => {
    const savedLogs = localStorage.getItem("lms-logs");
    if (savedLogs) return JSON.parse(savedLogs);
    
    // Default initial logs to make the dashboard look populated
    const now = new Date();
    return [
      {
        id: "log-1",
        timestamp: new Date(now - 1000 * 60 * 60 * 2).toISOString(),
        type: "enrollment",
        studentName: "Liam Smith",
        message: "Student Liam Smith enrolled. Track 'Full Stack Development' auto-assigned based on interests (Full Stack, Web Dev).",
      },
      {
        id: "log-2",
        timestamp: new Date(now - 1000 * 60 * 60 * 1.5).toISOString(),
        type: "unlock",
        studentName: "Aditi Patel",
        message: "Module unlocked for Aditi Patel: 'Modern JavaScript (ES6+)' in Frontend Development track.",
      },
      {
        id: "log-3",
        timestamp: new Date(now - 1000 * 60 * 45).toISOString(),
        type: "lesson",
        studentName: "Aarav Sharma",
        message: "Aarav Sharma completed lesson: 'Semantic HTML5 Elements'.",
      },
      {
        id: "log-4",
        timestamp: new Date(now - 1000 * 60 * 10).toISOString(),
        type: "completion",
        studentName: "Sophia Sophia",
        message: "Sophia Sophia completed the 'Frontend Development' track! Completion Badge #FE-1082 generated.",
      }
    ];
  });

  // 4. Toast notifications list
  const [toasts, setToasts] = useState([]);

  // Persist states
  useEffect(() => {
    localStorage.setItem("lms-students", JSON.stringify(students));
  }, [students]);

  useEffect(() => {
    localStorage.setItem("lms-logs", JSON.stringify(logs));
  }, [logs]);

  useEffect(() => {
    localStorage.setItem("lms-theme", theme);
    const root = window.document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [theme]);

  // Show dynamic toast
  const addToast = (message, type = "info") => {
    const id = generateToastId();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      removeToast(id);
    }, 4000);
  };

  const removeToast = (id) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  const addLog = (type, studentName, message) => {
    const newLog = {
      id: Date.now().toString(),
      timestamp: new Date().toISOString(),
      type,
      studentName,
      message
    };
    setLogs(prev => [newLog, ...prev].slice(0, 100)); // Limit to 100 logs
  };

  const toggleTheme = () => {
    setTheme(prev => prev === "light" ? "dark" : "light");
  };

  // Student CRUD operations
  const addStudent = (studentData) => {
    const { name, email, interests, status } = studentData;
    const assignedTrackId = matchTrackByInterests(interests);
    const track = tracks.find(t => t.id === assignedTrackId);

    // Initial positioning
    const firstModule = track.modules[0];
    const firstLesson = firstModule.lessons[0];

    const newStudent = {
      id: `stud-${Date.now()}`,
      name,
      email,
      interests: interests.filter(i => i.trim() !== ""),
      trackId: assignedTrackId,
      completedLessons: [],
      currentModuleId: firstModule.id,
      currentLessonId: firstLesson.id,
      status: status || "Active",
      joinedAt: new Date().toISOString().split("T")[0]
    };

    setStudents(prev => [newStudent, ...prev]);
    addLog("enrollment", name, `Student ${name} enrolled. Track '${track.title}' auto-assigned based on interests (${newStudent.interests.join(", ")}).`);
    addToast(`New Track Assigned: '${track.title}' for ${name}`, "enrollment");
  };

  const deleteStudent = (studentId) => {
    const student = students.find(s => s.id === studentId);
    if (!student) return;

    setStudents(prev => prev.filter(s => s.id !== studentId));
    addLog("delete", student.name, `Student record deleted for ${student.name}.`);
    addToast(`Student deleted: ${student.name}`, "info");
  };

  const editStudent = (studentId, updatedFields) => {
    setStudents(prev => prev.map(s => {
      if (s.id === studentId) {
        const merged = { ...s, ...updatedFields };
        
        // If track changed, recalculate current position
        if (updatedFields.trackId && updatedFields.trackId !== s.trackId) {
          const newTrack = tracks.find(t => t.id === updatedFields.trackId);
          const firstMod = newTrack.modules[0];
          merged.completedLessons = [];
          merged.currentModuleId = firstMod.id;
          merged.currentLessonId = firstMod.lessons[0].id;
          if (merged.status === "Completed") merged.status = "Active";
          
          addLog("enrollment", merged.name, `Student ${merged.name} moved to track '${newTrack.title}'. Progress reset.`);
          addToast(`Track updated for ${merged.name}`, "info");
        }
        
        return merged;
      }
      return s;
    }));
  };

  // Sequential Unlocking & Progression logic
  const toggleLessonCompletion = (studentId, lessonId, isCompleted) => {
    setStudents(prev => prev.map(s => {
      if (s.id !== studentId) return s;

      const track = tracks.find(t => t.id === s.trackId);
      
      // Compile ordered lessons list
      const orderedLessons = [];
      track.modules.forEach(m => {
        m.lessons.forEach(l => {
          orderedLessons.push({ lessonId: l.id, moduleId: m.id });
        });
      });

      let updatedCompleted = [...s.completedLessons];
      if (isCompleted) {
        if (!updatedCompleted.includes(lessonId)) {
          updatedCompleted.push(lessonId);
        }
      } else {
        updatedCompleted = updatedCompleted.filter(id => id !== lessonId);
      }

      // Re-evaluate next uncompleted lesson in sequential order
      const firstUncompleted = orderedLessons.find(ol => !updatedCompleted.includes(ol.lessonId));
      let currentModuleId;
      let currentLessonId;
      let status = s.status;

      if (!firstUncompleted) {
        // Everything completed!
        status = "Completed";
        const lastMod = track.modules[track.modules.length - 1];
        currentModuleId = lastMod.id;
        currentLessonId = lastMod.lessons[lastMod.lessons.length - 1].id;

        // Triggers once
        if (s.status !== "Completed") {
          addLog("completion", s.name, `${s.name} completed the '${track.title}' track! Completion Badge Generated.`);
          addToast(`Track Completed! Badge awarded to ${s.name}`, "completion");
        }
      } else {
        // Still has work to do
        if (status === "Completed") status = "Active";

        const nextModId = firstUncompleted.moduleId;
        const nextLessonId = firstUncompleted.lessonId;

        // Check if a new module was unlocked
        if (isCompleted && nextModId !== s.currentModuleId) {
          const oldModIndex = track.modules.findIndex(m => m.id === s.currentModuleId);
          const newModIndex = track.modules.findIndex(m => m.id === nextModId);
          
          if (newModIndex > oldModIndex) {
            const nextMod = track.modules.find(m => m.id === nextModId);
            addLog("unlock", s.name, `${s.name} completed all lessons in module. Next module unlocked: '${nextMod.title}'.`);
            addToast(`Congratulations! Next module unlocked for ${s.name}`, "unlock");
          }
        } else if (isCompleted) {
          const currentLessonObj = track.modules.flatMap(m => m.lessons).find(l => l.id === lessonId);
          addLog("lesson", s.name, `${s.name} completed lesson: '${currentLessonObj?.title || lessonId}'.`);
          addToast(`Lesson Completed: ${currentLessonObj?.title || lessonId}`, "lesson");
        } else {
          addLog("lesson", s.name, `${s.name} unchecked lesson.`);
        }

        currentModuleId = nextModId;
        currentLessonId = nextLessonId;
      }

      return {
        ...s,
        completedLessons: updatedCompleted,
        currentModuleId,
        currentLessonId,
        status
      };
    }));
  };

  // Simulation controls
  const simulateEnrollment = () => {
    const names = [
      "Kavya Nair", "Ethan Vance", "Zoya Khan", "Aisha Rahman", "Mateo Silva",
      "Charlotte Dubois", "Yuki Sato", "Chen Wei", "Amara Okafor", "Lucas Rossi"
    ];
    const interestsPool = [
      ["React", "HTML/CSS", "UI/UX", "JavaScript"],
      ["Node.js", "MongoDB", "SQL", "APIs", "Server Security"],
      ["Full Stack", "MERN Stack", "Vite", "Docker", "CI/CD"],
      ["Python", "Pandas", "Statistics", "Data Analytics"],
      ["Machine Learning", "Neural Networks", "PyTorch", "AI Models"]
    ];

    const randomName = names[Math.floor(Math.random() * names.length)];
    const nameWithSuffix = `${randomName} (${Math.floor(Math.random()*900 + 100)})`;
    const email = `${randomName.replace(" ", ".").toLowerCase()}@lms-engine.edu`;
    const interests = interestsPool[Math.floor(Math.random() * interestsPool.length)];

    addStudent({
      name: nameWithSuffix,
      email,
      interests,
      status: "Active"
    });
  };

  const simulateRandomLessonCompletion = () => {
    // Find active students
    const activeStudents = students.filter(s => s.status === "Active");
    if (activeStudents.length === 0) {
      addToast("No active students to simulate progress", "warning");
      return;
    }

    const student = activeStudents[Math.floor(Math.random() * activeStudents.length)];
    const currentLessonId = student.currentLessonId;
    
    toggleLessonCompletion(student.id, currentLessonId, true);
  };

  const clearAllData = () => {
    localStorage.removeItem("lms-students");
    localStorage.removeItem("lms-logs");
    setStudents(getInitialStudents());
    const now = new Date();
    setLogs([
      {
        id: "log-reset",
        timestamp: now.toISOString(),
        type: "info",
        studentName: "System",
        message: "LMS Automation Engine state database reset to initial 50 student records."
      }
    ]);
    addToast("Database Reset: Loaded default 50 students.", "info");
  };

  return (
    <LmsContext.Provider value={{
      theme,
      toggleTheme,
      students,
      tracks,
      logs,
      toasts,
      addToast,
      removeToast,
      addStudent,
      deleteStudent,
      editStudent,
      toggleLessonCompletion,
      simulateEnrollment,
      simulateRandomLessonCompletion,
      clearAllData
    }}>
      {children}
    </LmsContext.Provider>
  );
};

// Utility function to export students data to CSV format and trigger download in-browser
import { tracks } from "../data/tracksData";

export const exportStudentsToCSV = (studentsList) => {
  if (!studentsList || studentsList.length === 0) return;

  const headers = [
    "Student ID",
    "Name",
    "Email",
    "Assigned Track",
    "Progress Percentage",
    "Completed Lessons Count",
    "Total Lessons Count",
    "Current Module",
    "Status",
    "Joined Date",
    "Interests"
  ];

  const rows = studentsList.map(student => {
    const track = tracks.find(t => t.id === student.trackId);
    const trackTitle = track ? track.title : student.trackId;
    const totalLessons = track ? track.modules.flatMap(m => m.lessons).length : 0;
    const completedCount = student.completedLessons.length;
    const progressPercent = totalLessons > 0 ? Math.round((completedCount / totalLessons) * 100) : 0;
    
    // Find current module title
    let currentModuleTitle = "N/A";
    if (track) {
      const currentMod = track.modules.find(m => m.id === student.currentModuleId);
      if (currentMod) currentModuleTitle = currentMod.title;
    }

    return [
      student.id,
      `"${student.name.replace(/"/g, '""')}"`,
      student.email,
      `"${trackTitle}"`,
      `${progressPercent}%`,
      completedCount,
      totalLessons,
      `"${currentModuleTitle.replace(/"/g, '""')}"`,
      student.status,
      student.joinedAt,
      `"${student.interests.join("; ")}"`
    ];
  });

  const csvContent = [
    headers.join(","),
    ...rows.map(e => e.join(","))
  ].join("\n");

  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  
  link.setAttribute("href", url);
  link.setAttribute("download", `lms_student_records_${new Date().toISOString().split("T")[0]}.csv`);
  link.style.visibility = "hidden";
  
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

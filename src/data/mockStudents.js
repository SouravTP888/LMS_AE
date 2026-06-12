// Dynamic generator for 50 realistic students aligned to various tracks with realistic progress
import { tracks } from "./tracksData";

const firstNames = [
  "Aarav", "Aditi", "Liam", "Emma", "Noah", "Olivia", "Oliver", "Ava", "Elijah", "Charlotte",
  "William", "Sophia", "James", "Amelia", "Benjamin", "Isabella", "Lucas", "Mia", "Henry", "Evelyn",
  "Alexander", "Harper", "Mason", "Camila", "Michael", "Gianna", "Ethan", "Abigail", "Daniel", "Luna",
  "Jacob", "Ella", "Logan", "Elizabeth", "Jackson", "Sofia", "Levi", "Emily", "Sebastian", "Avery",
  "Mateo", "Mila", "Jack", "Scarlett", "Owen", "Eleanor", "John", "Madison", "Wyatt", "Layla"
];

const lastNames = [
  "Sharma", "Patel", "Smith", "Johnson", "Williams", "Brown", "Jones", "Garcia", "Miller", "Davis",
  "Rodriguez", "Martinez", "Hernandez", "Lopez", "Gonzalez", "Wilson", "Anderson", "Thomas", "Taylor", "Moore",
  "Jackson", "Martin", "Lee", "Perez", "Thompson", "White", "Harris", "Sanchez", "Clark", "Ramirez",
  "Lewis", "Robinson", "Walker", "Young", "Allen", "King", "Wright", "Scott", "Torres", "Nguyen",
  "Hill", "Flores", "Green", "Adams", "Nelson", "Baker", "Hall", "Rivera", "Campbell", "Mitchell"
];

const interestsMap = {
  frontend: ["UI/UX", "HTML/CSS", "JavaScript", "React", "Web Design", "Mobile Layouts"],
  backend: ["Databases", "Node.js", "APIs", "Server Security", "PostgreSQL", "Cloud Architecture"],
  fullstack: ["Full Stack", "MERN", "Vite", "Web Dev", "REST APIs", "Docker", "CI/CD"],
  datascience: ["Python", "Pandas", "Statistics", "Data Visualisation", "Jupyter", "Analytics"],
  aiml: ["Neural Networks", "Deep Learning", "TensorFlow", "Math", "PyTorch", "Transformers"]
};

// Generates 50 consistent mock students
export const getInitialStudents = () => {
  const students = [];

  for (let i = 1; i <= 50; i++) {
    const firstName = firstNames[i - 1];
    const lastName = lastNames[i - 1];
    const name = `${firstName} ${lastName}`;
    const email = `${firstName.toLowerCase()}.${lastName.toLowerCase()}@lms-engine.edu`;
    
    // Distribute tracks evenly
    const trackKeys = ["frontend", "backend", "fullstack", "datascience", "aiml"];
    const trackId = trackKeys[i % 5];
    const track = tracks.find(t => t.id === trackId);
    
    // Choose status
    // 10 Completed (all lessons done)
    // 5 Paused
    // 35 Active
    let status = "Active";
    if (i <= 10) status = "Completed";
    else if (i > 45) status = "Paused";

    // Gather all lessons for this track
    const trackLessons = [];
    track.modules.forEach(m => {
      m.lessons.forEach(l => {
        trackLessons.push({ lessonId: l.id, moduleId: m.id });
      });
    });

    let completedLessons = [];
    if (status === "Completed") {
      completedLessons = trackLessons.map(l => l.lessonId);
    } else {
      // Partially complete lessons sequentially
      // Give them a random completion percentage between 0% and 90%
      const totalLessonsCount = trackLessons.length;
      let completionRatio = (i % 10) / 10; // 0.0 to 0.9
      if (completionRatio === 0) completionRatio = 0.15; // guarantee some progress
      
      const completedCount = Math.floor(totalLessonsCount * completionRatio);
      for (let j = 0; j < completedCount; j++) {
        completedLessons.push(trackLessons[j].lessonId);
      }
    }

    // Determine current unlocked module and lesson
    let currentModuleId;
    let currentLessonId;

    if (status === "Completed") {
      // Set to last module and last lesson
      const lastModule = track.modules[track.modules.length - 1];
      currentModuleId = lastModule.id;
      currentLessonId = lastModule.lessons[lastModule.lessons.length - 1].id;
    } else {
      // Find the first lesson that is NOT completed
      const nextUncompleted = trackLessons.find(tl => !completedLessons.includes(tl.lessonId));
      if (nextUncompleted) {
        currentModuleId = nextUncompleted.moduleId;
        currentLessonId = nextUncompleted.lessonId;
      } else {
        // Fallback (completed)
        const lastModule = track.modules[track.modules.length - 1];
        currentModuleId = lastModule.id;
        currentLessonId = lastModule.lessons[lastModule.lessons.length - 1].id;
        status = "Completed";
      }
    }

    // Determine registration date in the past 60 days
    const joinedDaysAgo = 5 + (i * 1.1);
    const joinedDate = new Date();
    joinedDate.setDate(joinedDate.getDate() - joinedDaysAgo);
    
    // Extract random interests for this track
    const availableInterests = interestsMap[trackId];
    const interests = [
      availableInterests[i % availableInterests.length],
      availableInterests[(i + 1) % availableInterests.length],
      availableInterests[(i + 2) % availableInterests.length]
    ];

    students.push({
      id: `stud-${i}`,
      name,
      email,
      interests,
      trackId,
      completedLessons,
      currentModuleId,
      currentLessonId,
      status,
      joinedAt: joinedDate.toISOString().split('T')[0]
    });
  }

  return students;
};

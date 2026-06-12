// Interest matching algorithm to assign learning tracks
export const matchTrackByInterests = (interests = []) => {
  const normalized = interests.map(i => i.toLowerCase().trim());
  
  const trackWeights = {
    frontend: ["html", "css", "javascript", "react", "design", "ui", "ux", "frontend", "layout", "web design"],
    backend: ["node", "express", "database", "postgres", "mongodb", "sql", "api", "security", "backend", "server", "architecture"],
    fullstack: ["full stack", "fullstack", "mern", "vite", "docker", "ci/cd", "deployment", "github", "integration"],
    datascience: ["python", "pandas", "numpy", "statistics", "data", "visualisation", "analysis", "jupyter", "analytics"],
    aiml: ["ai", "ml", "machine learning", "neural", "deep learning", "pytorch", "tensorflow", "transformers", "math"]
  };

  let bestTrack = "frontend";
  let maxMatches = -1;

  Object.entries(trackWeights).forEach(([trackId, keywords]) => {
    let matches = 0;
    normalized.forEach(interest => {
      keywords.forEach(keyword => {
        if (interest.includes(keyword) || keyword.includes(interest)) {
          matches++;
        }
      });
    });
    
    if (matches > maxMatches) {
      maxMatches = matches;
      bestTrack = trackId;
    }
  });

  return bestTrack;
};

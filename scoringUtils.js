// Smart Student Competency Analysis - Weighted Scoring Algorithm
// Formula: 50% Academic + 30% Skills (10pts per skill, max 30) + 20% Activity

/**
 * Calculates competency score using weighted algorithm
 * @param {Object} student - Student data object
 * @returns {number} Final competency score (0-100)
 */
export const calculateCompetencyScore = (student) => {
  // 1. ACADEMIC SCORE (50% weight) - Direct scaling
  const academicWeighted = (student.academicScore / 100) * 50;

  // 2. SKILLS SCORE (30% weight) - 10 points per skill, max 30 points
  const skillsCount = student.skills.length;
  const skillsScore = Math.min(skillsCount * 10, 30); // Cap at 30
  const skillsWeighted = (skillsScore / 100) * 30;

  // 3. ACTIVITY SCORE (20% weight) - Direct scaling  
  const activityWeighted = (student.activityScore / 100) * 20;

  // 4. FINAL COMPETENCY SCORE (0-100)
  const totalScore = academicWeighted + skillsWeighted + activityWeighted;
  
  return Math.round(totalScore * 10) / 10; // Round to 1 decimal
};

/**
 * Generates mock student data for demo
 */
export const generateMockStudents = () => [
  {
    id: 1,
    name: "Aarav Sharma",
    academicScore: 92,
    skills: ["React", "JavaScript", "Node.js", "Python"],
    activityScore: 85
  },
  {
    id: 2,
    name: "Priya Patel",
    academicScore: 88,
    skills: ["React", "Tailwind", "Firebase"],
    activityScore: 78
  },
  {
    id: 3,
    name: "Rahul Kumar",
    academicScore: 95,
    skills: ["Python", "Django", "Machine Learning"],
    activityScore: 92
  },
  {
    id: 4,
    name: "Sneha Gupta",
    academicScore: 78,
    skills: ["JavaScript", "CSS", "HTML"],
    activityScore: 65
  },
  {
    id: 5,
    name: "Vikram Singh",
    academicScore: 96,
    skills: ["React", "Next.js", "TypeScript", "MongoDB"],
    activityScore: 88
  },
  {
    id: 6,
    name: "Ananya Rao",
    academicScore: 84,
    skills: ["Python", "Flask", "PostgreSQL"],
    activityScore: 72
  }
];
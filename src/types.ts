export interface RecommendedCourse {
  code: string;
  name: string;
  nameEn: string;
  sks: number;
  category: 'Mata Kuliah Wajib' | 'Pilihan Utama' | 'Peminatan' | 'Interdisipliner' | string;
  recommendedSemester: string;
  difficultyLevel: 'Fundamental' | 'Menengah' | 'Lanjutan' | string;
  relevanceRating: number;
  whyRelevant: string;
  keyTopics: string[];
  skillsGained: string[];
  projectIdea: string;
}

export interface RoadmapPhase {
  phaseName: string;
  targetSemester: string;
  description: string;
  keyMilestone: string;
}

export interface SkillsBreakdown {
  technicalSkills: string[];
  softSkills: string[];
  toolsAndFrameworks: string[];
}

export interface RecommendationResult {
  careerTitle: string;
  careerMatchScore: number;
  analysisSummary: string;
  industryTrends: string;
  courses: RecommendedCourse[];
  roadmap: RoadmapPhase[];
  skillsBreakdown: SkillsBreakdown;
  certifications: string[];
  tipsForSuccess: string[];
  isSample?: boolean;
  isFallback?: boolean;
  note?: string;
  errorMessage?: string;
}

export interface StudentInput {
  careerGoal: string;
  currentMajor: string;
  currentSemester: string;
  preferredFocus: string;
  interestTags: string[];
}

export interface ProjectFile {
  name: string;
  path: string;
  language: string;
  content: string;
  description: string;
}

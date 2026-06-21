export interface AssessmentAnswers {
  ageGroup: string;
  occupation: string;
  screenTime: string;
  mostUsedApps: string[];
  biggestDistraction: string;
  purpose: string;
  productivity: string;
  sleepQuality: string;
  notifFrequency: string;
  focusLevel: string;
  stressLevel: string;
  dependency: string;
  lateNightUsage: boolean;
  motivationLevel: string;
  abilityToComplete: string;
  dailyRoutine: string;
}

export interface AssessmentReport {
  wellbeingScore: number;
  focusScore: number;
  productivityScore: number;
  sleepHealth: string;
  distractionLevel: string;
  screenTimeAnalysis: string;
  summary: string;
  insights: string[];
  recommendations: string[];
}

export interface DailyGoalTask {
  id: string;
  text: string;
  done: boolean;
  category: "Focus" | "Detox" | "Mindfulness" | "Sleep" | string;
}

export interface WeeklyGoalTask {
  id: string;
  text: string;
  done: boolean;
  week: number;
}

export interface RoadmapPlan {
  goalTitle: string;
  difficulty: string;
  dailyTasks: DailyGoalTask[];
  weeklyTasks: WeeklyGoalTask[];
  milestones: string[];
  weeklyMotivation: string;
}

export interface Message {
  id: string;
  role: "user" | "model";
  text: string;
  timestamp: string;
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswerIndex: number;
  explanation: string;
}

export interface TutorialStep {
  title: string;
  description: string;
  visualId: string;
}

export interface LearnLesson {
  id: string;
  title: string;
  tagline: string;
  illustration: string; // React element name or icon key
  shortExplanation: string;
  fullContent: string[];
  quiz: QuizQuestion;
  completionBadge: string; // Name of badge unlocked
  completed: boolean;
  steps?: TutorialStep[];
}

export interface BadgeItem {
  id: string;
  title: string;
  description: string;
  icon: string; // Lucide icon name
  unlockedAt: string | null;
  countNeeded?: number;
  currentCount?: number;
}

export interface FocusSession {
  type: "Pomodoro" | "Deep Focus" | "Custom";
  durationMinutes: number;
  completedAt: string;
  ambientSound: string;
}

export interface WeeklyReflection {
  date: string;
  well: string;
  distracted: string;
  completedGoal: string;
  toImprove: string;
  aiFeedback?: string;
  score: number;
}

export interface UserProfile {
  name: string;
  email: string;
  ageGroup: string;
  occupation: string;
  streak: number;
  totalFocusHours: number;
  goalsCompletedCount: number;
  preferredName?: string;
}

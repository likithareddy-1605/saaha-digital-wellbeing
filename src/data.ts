import { BadgeItem } from "./types";
import { LEARN_LESSONS as LESSONS_LIST } from "./lessonsData";

export const LEARN_LESSONS = LESSONS_LIST;

export const INITIAL_BADGES: BadgeItem[] = [
  {
    id: "first-goal",
    title: "First Goal",
    description: "Successfully created your initial tailored target roadmap.",
    icon: "Target",
    unlockedAt: null
  },
  {
    id: "three-goals",
    title: "3 Goals",
    description: "Completed 3 active digital wellbeing goals across your dashboard.",
    icon: "Award",
    unlockedAt: null,
    countNeeded: 3,
    currentCount: 0
  },
  {
    id: "streak-7",
    title: "7-Day Streak",
    description: "Maintained a 7-day consistent logging streak.",
    icon: "Flame",
    unlockedAt: null,
    countNeeded: 7,
    currentCount: 1
  },
  {
    id: "streak-15",
    title: "15-Day Streak",
    description: "Kept a flawless 15-day streak balancing digital activities.",
    icon: "Zap",
    unlockedAt: null,
    countNeeded: 15,
    currentCount: 1
  },
  {
    id: "streak-30",
    title: "30-Day Streak",
    description: "Showed elite consistency for 30 consecutive days of balance.",
    icon: "ShieldCheck",
    unlockedAt: null,
    countNeeded: 30,
    currentCount: 1
  },
  {
    id: "focus-champ",
    title: "Focus Champion",
    description: "Completeted your first uninterrupted Pomodoro focus session.",
    icon: "Hourglass",
    unlockedAt: null
  },
  {
    id: "digital-balance",
    title: "Digital Balance",
    description: "Achieved a Focus Score higher than 75% on an assessment report.",
    icon: "Scale",
    unlockedAt: null
  },
  {
    id: "consistency-hero",
    title: "Consistency Hero",
    description: "Completed all scheduled weekly task checkouts on SAAHA.",
    icon: "Heart",
    unlockedAt: null
  }
];

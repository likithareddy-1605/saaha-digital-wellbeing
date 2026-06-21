import React, { useState, useEffect } from "react";
import { 
  Compass, 
  Smile, 
  Target, 
  Flame, 
  Hourglass, 
  Award, 
  User, 
  BookOpen, 
  Clock, 
  LogOut, 
  Info, 
  Plus, 
  ChevronRight, 
  Check, 
  CheckSquare, 
  Settings, 
  Edit,
  Eye, 
  EyeOff, 
  AlertCircle, 
  Moon, 
  SmilePlus, 
  BrainCircuit, 
  Activity, 
  ArrowRight, 
  Calendar,
  Sparkles,
  Book,
  BarChart,
  HelpCircle,
  X,
  Bell,
  Volume2,
  Lock,
  Smartphone,
  ChevronLeft,
  RefreshCw
} from "lucide-react";
import MobileContainer from "./components/MobileContainer";
import FocusMode from "./components/FocusMode";
import AICoach from "./components/AICoach";
import VisualTutorial from "./components/VisualTutorial";
import SaahaLogo from "./components/SaahaLogo";
import { LEARN_LESSONS, INITIAL_BADGES } from "./data";
import { 
  AssessmentAnswers, 
  AssessmentReport, 
  RoadmapPlan, 
  DailyGoalTask, 
  WeeklyGoalTask, 
  LearnLesson, 
  BadgeItem, 
  FocusSession, 
  WeeklyReflection,
  UserProfile 
} from "./types";

export default function App() {
  // Navigation & Lifecycle states
  const [currentScreen, setCurrentScreen] = useState<
    "SPLASH" | "ONBOARDING" | "WELCOME" | "LOGIN" | "CREATE_ACCOUNT" | "SMART_ONBOARDING" | "ASSESSMENT" | "ASSESSMENT_REPORT" | "MAIN"
  >("SPLASH");
  
  // Active sub-tab inside parent screen "MAIN"
  const [activeTab, setActiveTab] = useState<"HOME" | "GOALS" | "COACH" | "LEARN" | "PROFILE">("HOME");

  // Onboarding sequence slider step (0, 1, 2)
  const [onboardingIndex, setOnboardingIndex] = useState(0);

  // Authentication model state
  const [authName, setAuthName] = useState("");
  const [authEmail, setAuthEmail] = useState("");
  const [authPassword, setAuthPassword] = useState("");
  const [authConfirmPassword, setAuthConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [authError, setAuthError] = useState("");

  // Smart Onboarding collected preferences
  const [smartStep, setSmartStep] = useState(1);
  const [userAgeGroup, setUserAgeGroup] = useState("19-25");
  const [userOccupation, setUserOccupation] = useState("College Student");

  // Authentication credential save simulation
  const [profile, setProfile] = useState<UserProfile>({
    name: "Alex",
    email: "alex@saaha.com",
    ageGroup: "19-25",
    occupation: "College Student",
    streak: 4,
    totalFocusHours: 12.5,
    goalsCompletedCount: 1
  });

  // Digital Wellbeing Questionnaire active questions
  const [assessmentStep, setAssessmentStep] = useState(0);
  const [assessmentAnswers, setAssessmentAnswers] = useState<AssessmentAnswers>({
    ageGroup: "19-25",
    occupation: "College Student",
    screenTime: "4-6 Hours",
    mostUsedApps: ["Instagram", "WhatsApp"],
    biggestDistraction: "Social Media scrolling",
    purpose: "Connecting with friends & leisure",
    productivity: "Medium",
    sleepQuality: "Fair - Wake up slightly tired",
    notifFrequency: "High (pings every few minutes)",
    focusLevel: "Struggling to stay on task",
    stressLevel: "Moderate stress after screen time",
    dependency: "Strongly dependent",
    lateNightUsage: true,
    motivationLevel: "High intent to balance",
    abilityToComplete: "Miss some deadlines due to browsing",
    dailyRoutine: "Flexible but irregular rest cycles"
  });

  // Report & Plan States
  const [assessmentReport, setAssessmentReport] = useState<AssessmentReport | null>(null);
  const [isGeneratingReport, setIsGeneratingReport] = useState(false);
  const [isGeneratingPlan, setIsGeneratingPlan] = useState(false);

  // Selected goals state
  const [customGoalTitle, setCustomGoalTitle] = useState("");
  const [selectedGoalOption, setSelectedGoalOption] = useState("");
  const [goalDeadline, setGoalDeadline] = useState("30 Days");
  const [goalWizardStep, setGoalWizardStep] = useState(1);
  const [goalAnswers, setGoalAnswers] = useState({
    focusHours: "2 Hours",
    preferredTime: "Evening",
    weaknesses: "High distraction from notifications",
  });

  // Generated Active Wellbeing Target Roadmap
  const [activePlan, setActivePlan] = useState<RoadmapPlan | null>({
    goalTitle: "Reduce Late Night Instagram Scrolling",
    difficulty: "Sustainable",
    dailyTasks: [
      { id: "dt1", text: "Turn on Grayscale mode after 10 PM", done: false, category: "Detox" },
      { id: "dt2", text: "Conduct one 25-minute Pomodoro focus session daily", done: true, category: "Focus" },
      { id: "dt3", text: "Leave phone charging away from normal arm length", done: false, category: "Sleep" },
      { id: "dt4", text: "Write 1-line daily reflection for AI Coach", done: false, category: "Mindfulness" }
    ],
    weeklyTasks: [
      { id: "wt1", text: "Commit to single detox hour during active dinner", done: false, week: 1 },
      { id: "wt2", text: "Calculate weekly total screen reduction statistics", done: false, week: 1 },
      { id: "wt3", text: "Complete 1 full SAAHA learning path lesson", done: false, week: 1 }
    ],
    milestones: [
      "Establish active awareness buffer (Days 1-7)",
      "Reduce distraction trigger frequency (Days 8-15)",
      "Solidify night restful environment (Days 16-30)"
    ],
    weeklyMotivation: "Every tiny screen restriction creates pristine mental energy for your true passions. Keep breathing!"
  });

  // Reflection System
  const [showWeeklyReflectionModal, setShowWeeklyReflectionModal] = useState(false);
  const [reflectionAnswers, setReflectionAnswers] = useState({
    well: "",
    distracted: "",
    completedGoal: "mostly",
    improvement: ""
  });
  const [weeklyReflectionReport, setWeeklyReflectionReport] = useState<WeeklyReflection | null>(null);
  const [isGeneratingReflection, setIsGeneratingReflection] = useState(false);

  // Learning Hub State
  const [lessons, setLessons] = useState<LearnLesson[]>(LEARN_LESSONS);
  const [selectedLesson, setSelectedLesson] = useState<LearnLesson | null>(null);
  const [quizSelectedOption, setQuizSelectedOption] = useState<number | null>(null);
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [quizAnswerIsCorrect, setQuizAnswerIsCorrect] = useState(false);

  // Gamification badges
  const [badges, setBadges] = useState<BadgeItem[]>(INITIAL_BADGES);
  const [showConfettiNotification, setShowConfettiNotification] = useState<string | null>(null);

  // Settings states
  const [pushNotificationEnabled, setPushNotificationEnabled] = useState(true);
  const [highContrastTheme, setHighContrastTheme] = useState(false);
  
  // Dark Mode State with theme preference persistence
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    const saved = localStorage.getItem("saaha-theme");
    return saved ? saved === "dark" : false;
  });

  // Preferred Name state with persistence
  const [preferredName, setPreferredName] = useState<string>(() => {
    const saved = localStorage.getItem("saaha-preferred-name");
    return saved || "Alex";
  });

  const [isEditingPreferredName, setIsEditingPreferredName] = useState(false);
  const [tempPreferredName, setTempPreferredName] = useState("");
  const [preferredNameError, setPreferredNameError] = useState("");

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("saaha-theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("saaha-theme", "light");
    }
  }, [darkMode]);

  useEffect(() => {
    localStorage.setItem("saaha-preferred-name", preferredName);
    setProfile(p => ({
      ...p,
      preferredName: preferredName
    }));
  }, [preferredName]);

  const getDynamicGreetingFromTime = () => {
    const hours = new Date().getHours();
    const name = preferredName;
    if (hours < 12) {
      return `Good Morning, ${name}! 🌸`;
    } else if (hours < 17) {
      return `Welcome back, ${name}.`;
    } else {
      return `Good Evening, ${name}! 🌙`;
    }
  };
  
  // Custom toast push alerts simulation
  const [simulatedNotification, setSimulatedNotification] = useState<string | null>(null);
  const [launchFocusScreen, setLaunchFocusScreen] = useState(false);

  // Automatic Splash Transition
  useEffect(() => {
    if (currentScreen === "SPLASH") {
      const timer = setTimeout(() => {
        setCurrentScreen("ONBOARDING");
      }, 2400);
      return () => clearTimeout(timer);
    }
  }, [currentScreen]);

  // Simulate notification schedule
  useEffect(() => {
    if (currentScreen === "MAIN") {
      const msgs = [
        "You're just one task away from today's goal. Keep going!",
        "Double check your phone posture! Hold it at eye level right now. 📱",
        "Keep breathing: Small daily progress creates grand lifetime results.",
        "Your future balanced self is cheering you on. Relax your shoulders."
      ];
      const notifyTimer = setTimeout(() => {
        const randomMsg = msgs[Math.floor(Math.random() * msgs.length)];
        setSimulatedNotification(randomMsg);
        // Play soft custom chirp frequency
        playNotificationChirp();
      }, 8000); // 8 seconds into demo
      return () => clearTimeout(notifyTimer);
    }
  }, [currentScreen]);

  const playNotificationChirp = () => {
    try {
      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.type = "sine";
      osc.frequency.setValueAtTime(840, audioCtx.currentTime);
      osc.frequency.setValueAtTime(1050, audioCtx.currentTime + 0.1);
      gain.gain.setValueAtTime(0.1, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.3);
      osc.start();
      osc.stop(audioCtx.currentTime + 0.3);
    } catch(err) {}
  };

  // Trigger Badge unlock logic
  const triggerNotification = (title: string) => {
    setShowConfettiNotification(title);
    playNotificationChirp();
    setTimeout(() => {
      setShowConfettiNotification(null);
    }, 4500);
  };

  const unlockBadge = (badgeId: string) => {
    setBadges(prev => prev.map(b => {
      if (b.id === badgeId && !b.unlockedAt) {
        triggerNotification(`Unlocked Badge: ${b.title}! 🎉`);
        return { ...b, unlockedAt: new Date().toLocaleDateString() };
      }
      return b;
    }));
  };

  // Authentication Flows
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!authEmail || !authPassword) {
      setAuthError("Please fill out all login fields.");
      return;
    }
    setAuthError("");
    const defaultName = authEmail.split("@")[0] || "Alex";
    const formattedName = defaultName.charAt(0).toUpperCase() + defaultName.slice(1);
    setProfile(prev => ({
      ...prev,
      name: formattedName,
      email: authEmail
    }));
    setPreferredName(formattedName);
    // Redirect to smart onboarding directly
    setCurrentScreen("SMART_ONBOARDING");
    triggerNotification("Logged in locally successfully!");
  };

  const handleCreateAccount = (e: React.FormEvent) => {
    e.preventDefault();
    if (!authName || !authEmail || !authPassword || !authConfirmPassword) {
      setAuthError("Please fill out all registration fields.");
      return;
    }
    if (authPassword !== authConfirmPassword) {
      setAuthError("Passwords do not match.");
      return;
    }
    setAuthError("");
    setProfile({
      name: authName,
      email: authEmail,
      ageGroup: "19-25",
      occupation: "College Student",
      streak: 1,
      totalFocusHours: 0,
      goalsCompletedCount: 0
    });
    setPreferredName(authName);
    setCurrentScreen("SMART_ONBOARDING");
    triggerNotification("Account built! Welcome to SAAHA.");
  };

  // Generate assessment analysis report from Node.js proxy server
  const fetchAssessmentAnalysis = async () => {
    setIsGeneratingReport(true);
    try {
      const res = await fetch("/api/wellbeing/assessment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(assessmentAnswers)
      });
      const data = await res.json();
      setAssessmentReport(data);
      // Automatically unlock Digital Balance badge if score is high
      if (data.wellbeingScore > 75) {
        unlockBadge("digital-balance");
      }
      setCurrentScreen("ASSESSMENT_REPORT");
    } catch (e) {
      console.error(e);
      // Hard fallback report
      setAssessmentReport({
        wellbeingScore: 68,
        focusScore: 55,
        productivityScore: 70,
        sleepHealth: "Compromised by late-night interactions. Restless patterns delay deep sleep.",
        distractionLevel: "Medium",
        screenTimeAnalysis: "Significant scrolling in social media during afternoon and late bedtime buffers.",
        summary: "You are showing strong intentionality inside your work routines, but notifications are breaking your deep flow state repeatedly. Establishing a calm boundary will boost focus score.",
        insights: [
          "Bedtime scrolling triggers optical fatigue.",
          "High notification frequency fractures focus in less than 15 minutes.",
          "Social networks act as passive procrastination traps."
        ],
        recommendations: [
          "Introduce a physical charging dock outside the bedroom.",
          "Utilize 25-minute Pomodoro sessions with soundscapes.",
          "Mute notification delivery on secondary gaming/lifestyle tools."
        ]
      });
      setCurrentScreen("ASSESSMENT_REPORT");
    } finally {
      setIsGeneratingReport(false);
    }
  };

  // Generate dynamic tailored goal plan from server proxy
  const fetchGoalRoadmap = async (goalText: string) => {
    setIsGeneratingPlan(true);
    try {
      const res = await fetch("/api/wellbeing/plan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: goalText,
          occupation: userOccupation,
          deadline: goalDeadline,
          answers: goalAnswers
        })
      });
      const data = await res.json();
      setActivePlan(data);
      unlockBadge("first-goal");
      
      // Navigate to Home dashboard page
      setActiveTab("HOME");
      setCurrentScreen("MAIN");
      triggerNotification("Your AI tailored target roadmap was formed! 🚀");
    } catch (e) {
      console.error(e);
      // Fallback goal format
      setActivePlan({
        goalTitle: goalText,
        difficulty: "Sustainable",
        dailyTasks: [
          { id: `dt-${Date.now()}-1`, text: "Check your screen stats before lunch", done: false, category: "Detox" },
          { id: `dt-${Date.now()}-2`, text: "Place focus device in drawer during critical work", done: false, category: "Focus" },
          { id: `dt-${Date.now()}-3`, text: "Switch on gentle posture reminders", done: false, category: "Mindfulness" },
          { id: `dt-${Date.now()}-4`, text: "Implement a 30-minute bedtime digital cutoff", done: false, category: "Sleep" }
        ],
        weeklyTasks: [
          { id: `wt-${Date.now()}-1`, text: `Establish rigid focus zones for "${goalText}"`, done: false, week: 1 },
          { id: `wt-${Date.now()}-2`, text: "Zero bedtime screens on Sunday Night", done: false, week: 1 },
          { id: `wt-${Date.now()}-3`, text: "Log custom mood indicators inside SAAHA", done: false, week: 1 }
        ],
        milestones: [
          "Initial screen reduction baseline (Days 1-5)",
          "Form healthy habit substitutions (Days 6-12)",
          "Enjoy enhanced deep sleep metrics (Days 13-21)"
        ],
        weeklyMotivation: "Every tiny choice redirects invaluable dopamine back to what truly matters. We are starting step-by-step!"
      });
      unlockBadge("first-goal");
      setActiveTab("HOME");
      setCurrentScreen("MAIN");
    } finally {
      setIsGeneratingPlan(false);
    }
  };

  // Set-up goals based on chosen demographic
  const getGoalRecommendationsByOccupation = () => {
    if (userOccupation.includes("Student") || userAgeGroup === "13-18") {
      return [
        "Focus for Exams",
        "Complete Syllabus",
        "Improve Coding",
        "Reduce Instagram",
        "Reduce Snapchat",
        "Read Daily",
        "Sleep Early"
      ];
    } else if (userOccupation.includes("Professional") || userOccupation.includes("Freelancer") || userOccupation.includes("Entrepreneur")) {
      return [
        "Improve Productivity",
        "Reduce Social Media",
        "Complete Project",
        "Learn New Skill",
        "Maintain Work-Life Balance"
      ];
    } else if (userOccupation.includes("Homemaker")) {
      return [
        "Spend More Family Time",
        "Healthy Phone Usage",
        "Morning Routine",
        "Fitness"
      ];
    } else {
      return [
        "Increase Productivity",
        "Customer Follow-ups",
        "Reduce Phone Distractions",
        "Business Reading"
      ];
    }
  };

  // Toggle tasks completion
  const handleToggleDailyTask = (taskId: string) => {
    if (!activePlan) return;
    const updatedDaily = activePlan.dailyTasks.map(t => {
      if (t.id === taskId) {
        const nextState = !t.done;
        if (nextState) {
          // Play micro chime sound
          playNotificationChirp();
          // Simulate dynamic badge criteria increase
          setProfile(p => ({ ...p, totalFocusHours: p.totalFocusHours + 0.2 }));
        }
        return { ...t, done: nextState };
      }
      return t;
    });

    setActivePlan({ ...activePlan, dailyTasks: updatedDaily });

    // Check if all daily tasks are completed
    const allCompletedNow = updatedDaily.every(t => t.done);
    if (allCompletedNow) {
      triggerNotification("Outstanding! All habits executed today. 🌟");
    }
  };

  const handleToggleWeeklyTask = (taskId: string) => {
    if (!activePlan) return;
    const updatedWeekly = activePlan.weeklyTasks.map(t => {
      if (t.id === taskId) {
        if (!t.done) {
          playNotificationChirp();
        }
        return { ...t, done: !t.done };
      }
      return t;
    });
    setActivePlan({ ...activePlan, weeklyTasks: updatedWeekly });
  };

  // Focus completion handler
  const handleFocusCompleted = (durationMinutes: number, type: string, mode: string) => {
    setProfile(prev => ({
      ...prev,
      totalFocusHours: prev.totalFocusHours + (durationMinutes / 60)
    }));
    triggerNotification(`Well done! You successfully held focus for ${durationMinutes} minutes. 🧘‍♂️`);
    unlockBadge("focus-champ");
  };

  // SAAHA Quiz action
  const handleSelectQuizOption = (index: number) => {
    if (quizSubmitted) return;
    setQuizSelectedOption(index);
  };

  const handleSubmitQuiz = () => {
    if (!selectedLesson || quizSelectedOption === null) return;
    setQuizSubmitted(true);
    const correctIndex = selectedLesson.quiz.correctAnswerIndex;
    const isCorrect = quizSelectedOption === correctIndex;
    setQuizAnswerIsCorrect(isCorrect);
    
    if (isCorrect) {
      // Unlock badge for this lesson
      unlockBadge("consistency-hero");
      // Set lesson completed state
      setLessons(prev => prev.map(l => {
        if (l.id === selectedLesson.id) {
          return { ...l, completed: true };
        }
        return l;
      }));
      // Show celebration trigger
      triggerNotification(`Lesson Passed! Badge Unlocked: ${selectedLesson.completionBadge} 🎓`);
    } else {
      triggerNotification("Incorrect answer. Please read the lesson text carefully and try again!");
    }
  };

  const handleNextLessonQuizReset = () => {
    setQuizSelectedOption(null);
    setQuizSubmitted(false);
    setSelectedLesson(null);
  };

  const handleVisualTutorialComplete = (badgeName: string) => {
    if (!selectedLesson) return;
    setLessons(prev => prev.map(l => {
      if (l.id === selectedLesson.id) {
        return { ...l, completed: true };
      }
      return l;
    }));
    unlockBadge("consistency-hero");
    triggerNotification(`Lesson Passed! Badge Unlocked: ${badgeName} 🏆`);
    setSelectedLesson(null);
  };

  // Submit Weekly Sunday Reflection
  const handleWeeklyReflectionSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsGeneratingReflection(true);
    
    // Simulate minor AI evaluation analysis
    setTimeout(() => {
      const positiveReport: WeeklyReflection = {
        date: new Date().toLocaleDateString(),
        well: reflectionAnswers.well,
        distracted: reflectionAnswers.distracted,
        completedGoal: reflectionAnswers.completedGoal,
        toImprove: reflectionAnswers.improvement,
        score: 85,
        aiFeedback: `Superb reflection! You maintained ${reflectionAnswers.completedGoal === "all" ? "flawless" : "steady"} progression. Your critical distraction point: "${reflectionAnswers.distracted}" is very common. Together with SAAHA Coach, let's configure a strict focus buffer around peak hours to reclaim this margin. Let's conquer the next week!`
      };
      setWeeklyReflectionReport(positiveReport);
      setIsGeneratingReflection(false);
      triggerNotification("AI Weekly Report generated beautifully! 📊");
    }, 1500);
  };

  const handleInteractiveAssessmentClick = (option: string, fieldName: keyof AssessmentAnswers) => {
    setAssessmentAnswers(prev => ({ ...prev, [fieldName]: option }));
  };

  return (
    <MobileContainer>
      
      {/* Visual top notification banner toast */}
      {showConfettiNotification && (
        <div className="absolute top-[84px] left-4 right-4 bg-gradient-to-r from-[#A294F9] to-[#CDC1FF] text-white py-3.5 px-4 rounded-2xl shadow-xl z-50 text-xs font-bold flex items-center justify-between border-2 border-white/40 animate-bounce">
          <div className="flex items-center gap-2.5">
            <Sparkles size={16} className="text-white animate-pulse" />
            <span>{showConfettiNotification}</span>
          </div>
          <button onClick={() => setShowConfettiNotification(null)}>
            <X size={14} className="text-white bg-black/10 p-0.5 rounded-full" />
          </button>
        </div>
      )}

      {/* Simulated Push Notification Banner */}
      {simulatedNotification && (
        <div className="absolute top-[84px] left-4 right-4 bg-white border border-[#CDC1FF] rounded-2xl p-3 shadow-lg z-50 flex items-start gap-2.5 animate-slide-in-down">
          <div className="p-2 bg-[#F5EFFF] rounded-xl text-[#A294F9]">
            <Bell size={18} />
          </div>
          <div className="flex-1 min-w-0">
            <h5 className="text-[11px] font-bold text-[#A294F9] flex items-center justify-between">
              SAAHA Wellbeing Alert
              <span className="text-[9px] font-medium text-[#6F6F6F]">Now</span>
            </h5>
            <p className="text-[11px] text-[#2B2B2B] mt-0.5 leading-relaxed">{simulatedNotification}</p>
          </div>
          <button 
            onClick={() => setSimulatedNotification(null)}
            className="text-[#6F6F6F]"
          >
            <X size={14} />
          </button>
        </div>
      )}

      {/* 1. SPLASH SCREEN */}
      {currentScreen === "SPLASH" && (
        <div className="flex-1 bg-gradient-to-b from-[#F5EFFF] via-[#E5D9F2] to-[#CDC1FF] flex flex-col justify-between p-6 text-center select-none animate-fade-in">
          <div></div>
          <div className="flex flex-col items-center">
            {/* Minimalist premium logo geometry */}
            <div className="w-28 h-28 bg-white dark:bg-[#252525] rounded-[32px] shadow-[0_12px_28px_rgba(162,148,249,0.25)] flex items-center justify-center animate-pulse mb-6">
              <SaahaLogo size={86} />
            </div>
            <h1 className="text-4xl font-extrabold tracking-tight text-[#2B2B2B]">SAAHA</h1>
            <p className="text-sm font-semibold text-[#6F6F6F] mt-2">Balance Your Screen, Balance Your Life.</p>
          </div>
          
          <div className="flex flex-col items-center gap-4">
            <div className="w-6 h-6 rounded-full border-2 border-white/60 border-t-[#A294F9] animate-spin"></div>
            <span className="text-[10px] text-[#6F6F6F]/80 uppercase tracking-widest font-bold">Personal Wellness Coach</span>
          </div>
        </div>
      )}

      {/* 2. ONBOARDING SCREEN FLOW */}
      {currentScreen === "ONBOARDING" && (
        <div className="flex-1 bg-[#F5EFFF] flex flex-col justify-between p-6">
          {/* Skip Header */}
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-1.5">
              <SaahaLogo size={18} />
              <span className="text-xs font-extrabold text-[#2B2B2B]">SAAHA</span>
            </div>
            <button 
              onClick={() => setCurrentScreen("WELCOME")}
              className="text-xs font-semibold text-[#6F6F6F] hover:text-[#2B2B2B]"
            >
              Skip
            </button>
          </div>

          {/* Slide view representation */}
          <div className="my-auto py-4">
            {onboardingIndex === 0 && (
              <div className="space-y-4 text-center">
                <div className="w-44 h-44 mx-auto bg-white rounded-full flex items-center justify-center shadow-md p-4">
                  <div className="text-center">
                    <Smartphone size={56} className="text-[#A294F9] mx-auto mb-2 animate-bounce" />
                    <div className="flex justify-center gap-1">
                      <span className="w-2.5 h-1.5 rounded-full bg-[#7DD87D]"></span>
                      <span className="w-4 h-1.5 rounded-full bg-[#7DD87D]"></span>
                      <span className="w-1.5 h-1.5 rounded-full bg-[#CDC1FF]"></span>
                    </div>
                  </div>
                </div>
                <h2 className="text-xl font-black text-[#2B2B2B]">Build Better Digital Habits</h2>
                <p className="text-xs text-[#6F6F6F] leading-relaxed max-w-xs mx-auto">
                  Understand how you use your phone, identify distractions, and create healthier boundaries without the guilt trip.
                </p>
              </div>
            )}

            {onboardingIndex === 1 && (
              <div className="space-y-4 text-center animate-fade-in">
                <div className="w-44 h-44 mx-auto bg-white rounded-full flex items-center justify-center shadow-md p-4">
                  <div className="text-center space-y-1">
                    <Target size={56} className="text-[#A294F9] mx-auto animate-pulse" />
                    <div className="text-[9px] text-[#7DD87D] font-black uppercase tracking-wider">Plan Formed</div>
                  </div>
                </div>
                <h2 className="text-xl font-black text-[#2B2B2B]">Achieve Your Goals</h2>
                <p className="text-xs text-[#6F6F6F] leading-relaxed max-w-xs mx-auto">
                  Set meaningful goals aligned to your lifestyle. Let SAAHA construct beautiful personalized checklists and trackable roadmaps.
                </p>
              </div>
            )}

            {onboardingIndex === 2 && (
              <div className="space-y-4 text-center animate-fade-in">
                <div className="w-44 h-44 mx-auto bg-white rounded-full flex items-center justify-center shadow-md p-4">
                  <div className="text-center space-y-2">
                    <div className="w-14 h-14 rounded-full bg-[#CDC1FF] flex items-center justify-center mx-auto text-[#2B2B2B] font-black text-xl">🤝</div>
                    <div className="text-[9px] text-[#A294F9] font-bold">CALM COACH</div>
                  </div>
                </div>
                <h2 className="text-xl font-black text-[#2B2B2B]">Meet Your AI Coach</h2>
                <p className="text-xs text-[#6F6F6F] leading-relaxed max-w-xs mx-auto">
                  Receive friendly guidance, gentle daily prompts, and practical distraction-mitigating suggestions every single day.
                </p>
              </div>
            )}
          </div>

          {/* Bottom Actions Slider Indicator */}
          <div className="space-y-6">
            {/* Bullets indicator */}
            <div className="flex justify-center gap-2">
              {[0, 1, 2].map((idx) => (
                <span
                  key={idx}
                  className={`h-2 rounded-full transition-all ${
                    onboardingIndex === idx ? "w-6 bg-[#A294F9]" : "w-2 bg-[#CDC1FF]/60"
                  }`}
                ></span>
              ))}
            </div>

            {/* Pagination Button triggers */}
            <div className="flex gap-4">
              {onboardingIndex > 0 ? (
                <button
                  onClick={() => setOnboardingIndex(p => p - 1)}
                  className="flex-1 py-3.5 px-4 bg-white rounded-2xl text-[#6F6F6F] font-bold text-xs shadow-sm hover:bg-slate-50 border border-[#CDC1FF]/40 active:scale-95 transition"
                >
                  Back
                </button>
              ) : null}

              {onboardingIndex < 2 ? (
                <button
                  onClick={() => setOnboardingIndex(p => p + 1)}
                  className="flex-1 py-3.5 px-4 bg-[#A294F9] rounded-2xl text-white font-bold text-xs shadow-md shadow-[#A294F9]/20 hover:opacity-95 active:scale-95 transition"
                >
                  Next Screen
                </button>
              ) : (
                <button
                  onClick={() => setCurrentScreen("WELCOME")}
                  className="flex-1 py-3.5 px-4 bg-gradient-to-r from-[#A294F9] to-[#CDC1FF] rounded-2xl text-white font-bold text-xs shadow-lg shadow-[#A294F9]/30 active:scale-95 transition"
                >
                  Get Started
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* 3. WELCOME SCREEN / CHOOSE AUTH */}
      {currentScreen === "WELCOME" && (
        <div className="flex-1 bg-[#F5EFFF] flex flex-col justify-between p-6">
          <div className="text-center pt-8">
            <span className="text-[10px] uppercase font-black tracking-widest text-[#A294F9] bg-[#E5D9F2] px-3 py-1 rounded-full">
              SAAHA Digital Wellbeing
            </span>
          </div>

          <div className="text-center space-y-4 flex flex-col items-center">
            <div className="w-24 h-24 bg-white dark:bg-[#252525] rounded-3xl flex items-center justify-center shadow-sm p-2">
              <SaahaLogo size={70} />
            </div>
            <h1 className="text-3xl font-extrabold text-[#2B2B2B]">SAAHA</h1>
            <p className="text-xs text-[#6F6F6F] max-w-xs mx-auto">
              "Balance Your Screen, Balance Your Life."
            </p>
          </div>

          <div className="space-y-3.5">
            <button
              onClick={() => setCurrentScreen("LOGIN")}
              className="w-full py-4 bg-[#A294F9] text-white font-bold text-xs rounded-2xl shadow-md shadow-[#A294F9]/20 hover:opacity-95 active:scale-95 transition"
            >
              Sign In to Account
            </button>
            <button
              onClick={() => setCurrentScreen("CREATE_ACCOUNT")}
              className="w-full py-4 bg-white text-[#2B2B2B] border border-[#CDC1FF] font-bold text-xs rounded-2xl shadow-sm hover:bg-slate-50 active:scale-95 transition"
            >
              Create SAAHA Account
            </button>
            
            <p className="text-[11px] text-center text-[#6F6F6F] pt-2">
              By choosing either, you agree to secure local MVP storage.
            </p>
          </div>
        </div>
      )}

      {/* 4. LOGIN SCREEN */}
      {currentScreen === "LOGIN" && (
        <div className="flex-1 bg-[#F5EFFF] flex flex-col justify-between p-6">
          <div>
            <button 
              onClick={() => setCurrentScreen("WELCOME")}
              className="text-[#6F6F6F] flex items-center gap-1 hover:text-[#2B2B2B] text-xs font-bold pt-2 mb-6"
            >
              <ChevronLeft size={16} /> Back
            </button>

            <div className="flex items-center gap-3 mb-5">
              <div className="p-1.5 bg-white dark:bg-[#252525] rounded-xl shadow-sm border border-[#CDC1FF]/25">
                <SaahaLogo size={48} />
              </div>
              <div>
                <h2 className="text-2xl font-black text-[#2B2B2B] leading-none mb-1">Sign In</h2>
                <p className="text-xs text-[#6F6F6F]">Access your digital wellness goals securely.</p>
              </div>
            </div>

            {authError && (
              <div className="mt-4 p-3 bg-[#FF6B6B]/15 border border-[#FF6B6B]/30 rounded-xl text-xs text-[#FF6B6B] flex items-center gap-2">
                <AlertCircle size={14} />
                <span>{authError}</span>
              </div>
            )}

            <form onSubmit={handleLogin} className="mt-6 space-y-4">
              <div>
                <label className="block text-[11px] font-bold text-[#6F6F6F] uppercase mb-1.5 px-1">Email or Username</label>
                <input
                  type="text"
                  placeholder="name@domain.com"
                  value={authEmail}
                  onChange={(e) => setAuthEmail(e.target.value)}
                  className="w-full bg-white border border-[#CDC1FF] rounded-xl px-3.5 py-3 text-xs text-[#2B2B2B] focus:outline-none focus:ring-2 focus:ring-[#A294F9]/60"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-[#6F6F6F] uppercase mb-1.5 px-1">Password</label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••"
                    value={authPassword}
                    onChange={(e) => setAuthPassword(e.target.value)}
                    className="w-full bg-white border border-[#CDC1FF] rounded-xl px-3.5 py-3 text-xs text-[#2B2B2B] pr-10 focus:outline-none focus:ring-2 focus:ring-[#A294F9]/60"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 top-3 text-[#6F6F6F]"
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              {/* Forgot password link */}
              <div className="text-right">
                <button
                  type="button"
                  onClick={() => alert("This interface is only a prototype view! Proceed to sign-in effortlessly.")}
                  className="text-[11px] font-bold text-[#A294F9] hover:underline"
                >
                  Forgot Password?
                </button>
              </div>

              <button
                type="submit"
                className="w-full py-4 bg-[#A294F9] text-white font-bold text-xs rounded-2xl shadow-md shadow-[#A294F9]/10 hover:opacity-95 active:scale-95 transition mt-6"
              >
                Sign In
              </button>
            </form>
          </div>

          <p className="text-xs text-center text-[#6F6F6F]">
            Don't have an account?{" "}
            <button 
              onClick={() => setCurrentScreen("CREATE_ACCOUNT")}
              className="text-[#A294F9] font-bold hover:underline"
            >
              Create Account
            </button>
          </p>
        </div>
      )}

      {/* 5. CREATE ACCOUNT SCREEN */}
      {currentScreen === "CREATE_ACCOUNT" && (
        <div className="flex-1 bg-[#F5EFFF] flex flex-col justify-between p-6">
          <div>
            <button 
              onClick={() => setCurrentScreen("WELCOME")}
              className="text-[#6F6F6F] flex items-center gap-1 hover:text-[#2B2B2B] text-xs font-bold pt-2 mb-4"
            >
              <ChevronLeft size={16} /> Back
            </button>

            <div className="flex items-center gap-3 mb-5">
              <div className="p-1.5 bg-white dark:bg-[#252525] rounded-xl shadow-sm border border-[#CDC1FF]/25">
                <SaahaLogo size={48} />
              </div>
              <div>
                <h2 className="text-2xl font-black text-[#2B2B2B] leading-none mb-1">Create Account</h2>
                <p className="text-xs text-[#6F6F6F]">A simple step to discover premium focus mechanics.</p>
              </div>
            </div>

            {authError && (
              <div className="mt-4 p-3 bg-[#FF6B6B]/15 border border-[#FF6B6B]/30 rounded-xl text-xs text-[#FF6B6B] flex items-center gap-2">
                <AlertCircle size={14} />
                <span>{authError}</span>
              </div>
            )}

            <form onSubmit={handleCreateAccount} className="mt-4 space-y-3">
              <div>
                <label className="block text-[11px] font-bold text-[#6F6F6F] uppercase mb-1.5 px-1">Full Name</label>
                <input
                  type="text"
                  placeholder="Alex Rivers"
                  value={authName}
                  onChange={(e) => setAuthName(e.target.value)}
                  className="w-full bg-white border border-[#CDC1FF] rounded-xl px-3.5 py-3 text-xs text-[#2B2B2B] focus:outline-none focus:ring-2 focus:ring-[#A294F9]/60"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-[#6F6F6F] uppercase mb-1.5 px-1">Email Address</label>
                <input
                  type="email"
                  placeholder="alex@domain.com"
                  value={authEmail}
                  onChange={(e) => setAuthEmail(e.target.value)}
                  className="w-full bg-white border border-[#CDC1FF] rounded-xl px-3.5 py-3 text-xs text-[#2B2B2B] focus:outline-none focus:ring-2 focus:ring-[#A294F9]/60"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-[#6F6F6F] uppercase mb-1.5 px-1">Password</label>
                <input
                  type="password"
                  placeholder="••••••••"
                  value={authPassword}
                  onChange={(e) => setAuthPassword(e.target.value)}
                  className="w-full bg-white border border-[#CDC1FF] rounded-xl px-3.5 py-3 text-xs text-[#2B2B2B] focus:outline-none focus:ring-2 focus:ring-[#A294F9]/60"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-[#6F6F6F] uppercase mb-1.5 px-1">Confirm Password</label>
                <input
                  type="password"
                  placeholder="••••••••"
                  value={authConfirmPassword}
                  onChange={(e) => setAuthConfirmPassword(e.target.value)}
                  className="w-full bg-white border border-[#CDC1FF] rounded-xl px-3.5 py-3 text-xs text-[#2B2B2B] focus:outline-none focus:ring-2 focus:ring-[#A294F9]/60"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 bg-[#A294F9] text-white font-bold text-xs rounded-2xl shadow-md hover:opacity-95 active:scale-95 transition mt-3"
              >
                Create SAAHA Account
              </button>
            </form>
          </div>

          <p className="text-xs text-center text-[#6F6F6F] mt-4">
            Already have an account?{" "}
            <button 
              onClick={() => setCurrentScreen("LOGIN")}
              className="text-[#A294F9] font-bold hover:underline"
            >
              Login
            </button>
          </p>
        </div>
      )}

      {/* 6. SMART USER ONBOARDING */}
      {currentScreen === "SMART_ONBOARDING" && (
        <div className="flex-1 bg-[#F5EFFF] flex flex-col justify-between p-6">
          <div>
            <div className="flex justify-between items-center mb-6">
              <span className="text-[10px] font-bold text-[#A294F9] uppercase tracking-wider bg-[#E5D9F2] px-3 py-1 rounded-full">
                Step {smartStep} of 2
              </span>
              <span className="text-xs font-semibold text-[#6F6F6F]">Profiling</span>
            </div>

            {smartStep === 1 ? (
              <div className="space-y-4 animate-fade-in text-left">
                <h2 className="text-xl font-black text-[#2B2B2B]">Which Age Group fits you best?</h2>
                <p className="text-xs text-[#6F6F6F]">We customize recommended daily goals and routines based on your age demographic.</p>
                
                <div className="grid grid-cols-2 gap-3 pt-2">
                  {["0–12", "13–18", "19–25", "26–40", "41–60", "60+"].map((age, i) => (
                    <button
                      key={i}
                      onClick={() => {
                        setUserAgeGroup(age);
                        // Trigger sensible default occupation based on age directly
                        if (age === "13–18") setUserOccupation("School Student");
                        else if (age === "19–25") setUserOccupation("College Student");
                        else if (age === "26–40") setUserOccupation("Working Professional");
                        else setUserOccupation("Employee");
                        
                        setSmartStep(2);
                      }}
                      className={`py-3.5 px-3 rounded-2xl border text-xs font-bold transition ${
                        userAgeGroup === age 
                          ? "bg-[#A294F9] text-white border-[#A294F9] shadow-sm" 
                          : "bg-white text-[#2B2B2B] border-[#CDC1FF] hover:bg-slate-50"
                      }`}
                    >
                      {age}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="space-y-4 animate-fade-in text-left">
                <h2 className="text-xl font-black text-[#2B2B2B]">Select your active occupation</h2>
                <p className="text-xs text-[#6F6F6F]">This triggers customized AI focus and study suggestions.</p>

                <div className="space-y-2.5 pt-2">
                  {(userAgeGroup === "13–18" ? [
                    "School Student",
                    "Intermediate Student",
                    "Diploma Student"
                  ] : userAgeGroup === "19–25" ? [
                    "College Student",
                    "Working Professional",
                    "Freelancer",
                    "Entrepreneur",
                    "Job Seeker"
                  ] : userAgeGroup === "26–40" ? [
                    "Working Professional",
                    "Business Owner",
                    "Teacher",
                    "Farmer",
                    "Homemaker",
                    "Government Employee"
                  ] : [
                    "Employee",
                    "Business",
                    "Farmer",
                    "Retired",
                    "Homemaker"
                  ]).map((occ, i) => (
                    <button
                      key={i}
                      onClick={() => setUserOccupation(occ)}
                      className={`w-full py-3.5 px-4 text-left rounded-2xl border text-xs font-bold transition flex justify-between items-center ${
                        userOccupation === occ
                          ? "bg-[#A294F9] text-white border-[#A294F9] shadow-sm"
                          : "bg-white text-[#2B2B2B] border-[#CDC1FF] hover:bg-slate-50"
                      }`}
                    >
                      <span>{occ}</span>
                      {userOccupation === occ && <Check size={14} />}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="flex gap-4 pt-6">
            {smartStep === 2 && (
              <button
                onClick={() => setSmartStep(1)}
                className="flex-1 py-4 bg-white border border-[#CDC1FF] rounded-2xl font-bold text-xs text-[#6F6F6F] active:scale-95 transition"
              >
                Previous Step
              </button>
            )}

            <button
              onClick={() => {
                if (smartStep === 1) {
                  setSmartStep(2);
                } else {
                  // Profile is fully generated. Save and proceed to ASSESSMENT
                  setProfile(p => ({
                    ...p,
                    ageGroup: userAgeGroup,
                    occupation: userOccupation
                  }));
                  setCurrentScreen("ASSESSMENT");
                }
              }}
              className="flex-1 py-4 bg-[#A294F9] text-white font-bold text-xs rounded-2xl shadow-sm hover:opacity-95 active:scale-95 transition"
            >
              Continue
            </button>
          </div>
        </div>
      )}

      {/* 7. DIGITAL WELLBEING ASSESSMENT */}
      {currentScreen === "ASSESSMENT" && (
        <div className="flex-1 bg-[#F5EFFF] flex flex-col justify-between p-6">
          <div>
            {/* Header progress timeline */}
            <div className="mb-4">
              <div className="flex justify-between items-center mb-1 bg-white/20 p-1.5 rounded-full">
                <span className="text-[10px] font-black text-[#6F6F6F] uppercase px-3">Questionnaire Progress</span>
                <span className="text-[10px] font-black text-[#A294F9] bg-[#E5D9F2] px-2 py-0.5 rounded-full">
                  {assessmentStep + 1} of 14
                </span>
              </div>
              <div className="w-full bg-[#E5D9F2] h-2 rounded-full overflow-hidden">
                <div 
                  className="bg-[#A294F9] h-2 transition-all duration-300"
                  style={{ width: `${((assessmentStep + 1) / 14) * 100}%` }}
                ></div>
              </div>
            </div>

            {/* Assessment step contents */}
            <div className="space-y-4 pt-1 animate-fade-in text-left">
              {assessmentStep === 0 && (
                <div className="space-y-3">
                  <h3 className="text-sm uppercase font-black text-[#6F6F6F] tracking-wider leading-none">SCREEN TIME RANGE</h3>
                  <h2 className="text-lg font-black text-[#2B2B2B]">What is your typical daily screen time?</h2>
                  <div className="grid grid-cols-1 gap-2 pt-2">
                    {["0–2 Hours (Light)", "2–4 Hours (Moderate)", "4–6 Hours (High)", "6–8 Hours (Intense)", "8+ Hours (Severe)"].map((opt) => (
                      <button
                        key={opt}
                        onClick={() => handleInteractiveAssessmentClick(opt, "screenTime")}
                        className={`py-3 px-3 rounded-xl border text-left text-xs font-semibold ${
                          assessmentAnswers.screenTime === opt ? "bg-[#CDC1FF] text-[#2B2B2B] border-[#A294F9]" : "bg-white text-[#2B2B2B] border-[#CDC1FF]"
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {assessmentStep === 1 && (
                <div className="space-y-3">
                  <h3 className="text-sm uppercase font-black text-[#6F6F6F] tracking-wider leading-none">PRIMARY FOCUS SINKS</h3>
                  <h2 className="text-lg font-black text-[#2B2B2B]">Select some of your most used apps:</h2>
                  <div className="grid grid-cols-2 gap-2 pt-2">
                    {["Instagram", "WhatsApp", "Snapchat", "YouTube", "TikTok", "Reddit", "Netflix", "Work Mail"].map((app) => {
                      const isSelected = assessmentAnswers.mostUsedApps.includes(app);
                      return (
                        <button
                          key={app}
                          onClick={() => {
                            const current = [...assessmentAnswers.mostUsedApps];
                            if (current.includes(app)) {
                              setAssessmentAnswers(prev => ({ 
                                ...prev, 
                                mostUsedApps: current.filter(x => x !== app) 
                              }));
                            } else {
                              setAssessmentAnswers(prev => ({ 
                                ...prev, 
                                mostUsedApps: [...current, app] 
                              }));
                            }
                          }}
                          className={`py-3 px-2 rounded-xl border text-center text-xs font-semibold truncate ${
                            isSelected ? "bg-[#CDC1FF] text-[#2B2B2B] border-[#A294F9] shadow-inner" : "bg-white text-[#2B2B2B] border-[#CDC1FF]"
                          }`}
                        >
                          {isSelected ? "✓ " : ""} {app}
                        </button>
                      );
                    })}
                  </div>
                  <p className="text-[10px] text-[#6F6F6F] text-center italic mt-2">Select as many as appropriate</p>
                </div>
              )}

              {assessmentStep === 2 && (
                <div className="space-y-3">
                  <h3 className="text-sm uppercase font-black text-[#6F6F6F] tracking-wider leading-none">PRIMARY DISTRACTION</h3>
                  <h2 className="text-lg font-black text-[#2B2B2B]">What is your absolute biggest distraction?</h2>
                  <div className="grid grid-cols-1 gap-2 pt-2">
                    {[
                      "Social Media recursive scrolling (Instagram/Snapchat)",
                      "Infinite short-form video feeds (TikTok/YouTube Shorts)",
                      "Instant messaging & chat groups pinging constantly",
                      "Mobile gaming loops",
                      "Information binging (News feeds, blogs, research)"
                    ].map((opt) => (
                      <button
                        key={opt}
                        onClick={() => handleInteractiveAssessmentClick(opt, "biggestDistraction")}
                        className={`py-3 px-3 rounded-xl border text-left text-xs font-medium ${
                          assessmentAnswers.biggestDistraction === opt ? "bg-[#CDC1FF] text-[#2B2B2B] border-[#A294F9]" : "bg-white text-[#2B2B2B] border-[#CDC1FF]"
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {assessmentStep === 3 && (
                <div className="space-y-3">
                  <h3 className="text-sm uppercase font-black text-[#6F6F6F] tracking-wider leading-none">DEVICE PORTAL</h3>
                  <h2 className="text-lg font-black text-[#2B2B2B]">What is the primary purpose of your phone?</h2>
                  <div className="grid grid-cols-1 gap-2 pt-2">
                    {[
                      "Daily business or academic study operations",
                      "Leisure browsing, gaming, relaxing",
                      "Connecting with close friends and relative family",
                      "A mechanism to distract myself from boredom"
                    ].map((opt) => (
                      <button
                        key={opt}
                        onClick={() => handleInteractiveAssessmentClick(opt, "purpose")}
                        className={`py-3 px-3 rounded-xl border text-left text-xs font-medium ${
                          assessmentAnswers.purpose === opt ? "bg-[#CDC1FF] text-[#2B2B2B] border-[#A294F9]" : "bg-white text-[#2B2B2B] border-[#CDC1FF]"
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {assessmentStep === 4 && (
                <div className="space-y-3">
                  <h3 className="text-sm uppercase font-black text-[#6F6F6F] tracking-wider leading-none">WORKFLOW</h3>
                  <h2 className="text-lg font-black text-[#2B2B2B]">Describe your typical daytime productivity level:</h2>
                  <div className="grid grid-cols-1 gap-2 pt-2">
                    {["High (Finish tasks quickly)", "Medium (Complete tasks but easily side-tracked)", "Low (Struggle with persistent procrastination)"].map((opt) => (
                      <button
                        key={opt}
                        required
                        onClick={() => handleInteractiveAssessmentClick(opt.split(" ")[0] as any, "productivity")}
                        className={`py-3 px-3 rounded-xl border text-left text-xs font-semibold ${
                          assessmentAnswers.productivity === opt.split(" ")[0] ? "bg-[#CDC1FF] text-[#2B2B2B] border-[#A294F9]" : "bg-white text-[#2B2B2B] border-[#CDC1FF]"
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {assessmentStep === 5 && (
                <div className="space-y-3">
                  <h3 className="text-sm uppercase font-black text-[#6F6F6F] tracking-wider leading-none">CIRCADIAN RHYTHMS</h3>
                  <h2 className="text-lg font-black text-[#2B2B2B]">How would you critique your sleep quality?</h2>
                  <div className="grid grid-cols-1 gap-2 pt-2">
                    {[
                      "Excellent - Wake up energetic and rested",
                      "Fair - Wake up slightly sluggish or tiered",
                      "Poor - Constantly wake up exhausted and sleep-deprived"
                    ].map((opt) => (
                      <button
                        key={opt}
                        onClick={() => handleInteractiveAssessmentClick(opt, "sleepQuality")}
                        className={`py-3 px-3 rounded-xl border text-left text-xs font-semibold ${
                          assessmentAnswers.sleepQuality === opt ? "bg-[#CDC1FF] text-[#2B2B2B] border-[#A294F9]" : "bg-white text-[#2B2B2B] border-[#CDC1FF]"
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {assessmentStep === 6 && (
                <div className="space-y-3">
                  <h3 className="text-sm uppercase font-black text-[#6F6F6F] tracking-wider leading-none">SCREEN SIGNALS</h3>
                  <h2 className="text-lg font-black text-[#2B2B2B]">How frequent are your notifications?</h2>
                  <div className="grid grid-cols-1 gap-2 pt-2">
                    {[
                      "Extremely High (constant buzz or screen lighting up)",
                      "Moderate (frequent but mostly conversational messages)",
                      "Low (I keep almost everything muted or silent)"
                    ].map((opt) => (
                      <button
                        key={opt}
                        onClick={() => handleInteractiveAssessmentClick(opt, "notifFrequency")}
                        className={`py-3 px-3 rounded-xl border text-left text-xs font-semibold ${
                          assessmentAnswers.notifFrequency === opt ? "bg-[#CDC1FF] text-[#2B2B2B] border-[#A294F9]" : "bg-white text-[#2B2B2B] border-[#CDC1FF]"
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {assessmentStep === 7 && (
                <div className="space-y-3">
                  <h3 className="text-sm uppercase font-black text-[#6F6F6F] tracking-wider leading-none">COGNITIVE FLOW</h3>
                  <h2 className="text-lg font-black text-[#2B2B2B]">Rate your current focus depth when working:</h2>
                  <div className="grid grid-cols-1 gap-2 pt-2">
                    {[
                      "Laser Sharp - Easily ignore any surrounding notifications",
                      "Moderate - Sidetracked on and off",
                      "Fragile - Instant urge to reach for phone when alert chimes"
                    ].map((opt) => (
                      <button
                        key={opt}
                        onClick={() => handleInteractiveAssessmentClick(opt, "focusLevel")}
                        className={`py-3 px-4 rounded-xl border text-left text-xs font-semibold ${
                          assessmentAnswers.focusLevel === opt ? "bg-[#CDC1FF] text-[#2B2B2B] border-[#A294F9]" : "bg-white text-[#2B2B2B] border-[#CDC1FF]"
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {assessmentStep === 8 && (
                <div className="space-y-3">
                  <h3 className="text-sm uppercase font-black text-[#6F6F6F] tracking-wider leading-none">PSYCHOLOGICAL COMFORT</h3>
                  <h2 className="text-lg font-black text-[#2B2B2B]">Do you feel mentally stressed/tired after scrolling?</h2>
                  <div className="grid grid-cols-1 gap-2 pt-2">
                    {[
                      "Yes - Feel empty or mildly frustrated due to wasted hours",
                      "Sometimes - Only if I browsed bad contents",
                      "No - Standard entertainment relief"
                    ].map((opt) => (
                      <button
                        key={opt}
                        onClick={() => handleInteractiveAssessmentClick(opt, "stressLevel")}
                        className={`py-3 px-3 rounded-xl border text-left text-xs font-semibold ${
                          assessmentAnswers.stressLevel === opt ? "bg-[#CDC1FF] text-[#2B2B2B] border-[#A294F9]" : "bg-white text-[#2B2B2B] border-[#CDC1FF]"
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {assessmentStep === 9 && (
                <div className="space-y-3">
                  <h3 className="text-sm uppercase font-black text-[#6F6F6F] tracking-wider leading-none">DEPENDENCY INDEX</h3>
                  <h2 className="text-lg font-black text-[#2B2B2B]">How long can you go comfortably without checking phone?</h2>
                  <div className="grid grid-cols-1 gap-2 pt-2">
                    {[
                      "Under 30 Minutes (Immediate urge to refresh)",
                      "1-2 Hours maximum",
                      "Half a day easily",
                      "A full day or more"
                    ].map((opt) => (
                      <button
                        key={opt}
                        onClick={() => handleInteractiveAssessmentClick(opt, "dependency")}
                        className={`py-3 px-3 rounded-xl border text-left text-xs font-semibold ${
                          assessmentAnswers.dependency === opt ? "bg-[#CDC1FF] text-[#2B2B2B] border-[#A294F9]" : "bg-white text-[#2B2B2B] border-[#CDC1FF]"
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {assessmentStep === 10 && (
                <div className="space-y-3">
                  <h3 className="text-sm uppercase font-black text-[#6F6F6F] tracking-wider leading-none">NIGHT SHIFT</h3>
                  <h2 className="text-lg font-black text-[#2B2B2B]">Do you use your phone late at night in bed?</h2>
                  <div className="grid grid-cols-2 gap-3 pt-2">
                    <button
                      onClick={() => setAssessmentAnswers(p => ({ ...p, lateNightUsage: true }))}
                      className={`py-6 px-4 rounded-2xl border text-center text-xs font-bold ${
                        assessmentAnswers.lateNightUsage ? "bg-[#CDC1FF] text-[#2B2B2B] border-[#A294F9]" : "bg-white text-[#2B2B2B] border-[#CDC1FF]"
                      }`}
                    >
                      <Moon className="mx-auto mb-2 text-[#A294F9]" />
                      <span>Yes, habitually</span>
                    </button>
                    <button
                      onClick={() => setAssessmentAnswers(p => ({ ...p, lateNightUsage: false }))}
                      className={`py-6 px-4 rounded-2xl border text-center text-xs font-bold ${
                        !assessmentAnswers.lateNightUsage ? "bg-[#CDC1FF] text-[#2B2B2B] border-[#A294F9]" : "bg-white text-[#2B2B2B] border-[#CDC1FF]"
                      }`}
                    >
                      <Sun className="mx-auto mb-2 text-amber-500" />
                      <span>No, strictly offline</span>
                    </button>
                  </div>
                </div>
              )}

              {assessmentStep === 11 && (
                <div className="space-y-3">
                  <h3 className="text-sm uppercase font-black text-[#6F6F6F] tracking-wider leading-none">MOTIVATION</h3>
                  <h2 className="text-lg font-black text-[#2B2B2B]">What represents your SAAHA commitment level?</h2>
                  <div className="grid grid-cols-1 gap-2 pt-2">
                    {[
                      "Extremely High - Willing to make trade-offs immediately",
                      "Moderate - Want to test minor boundary limits",
                      "Curious - Just exploring habit indicators"
                    ].map((opt) => (
                      <button
                        key={opt}
                        onClick={() => handleInteractiveAssessmentClick(opt, "motivationLevel")}
                        className={`py-3 px-3 rounded-xl border text-left text-xs font-semibold ${
                          assessmentAnswers.motivationLevel === opt ? "bg-[#CDC1FF] text-[#2B2B2B] border-[#A294F9]" : "bg-white text-[#2B2B2B] border-[#CDC1FF]"
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {assessmentStep === 12 && (
                <div className="space-y-3">
                  <h3 className="text-sm uppercase font-black text-[#6F6F6F] tracking-wider leading-none">EXECUTION INDEX</h3>
                  <h2 className="text-lg font-black text-[#2B2B2B]">How often do you complete your planned tasks because of phone?</h2>
                  <div className="grid grid-cols-1 gap-2 pt-2">
                    {[
                      "Always Complete (tech does not override my planner)",
                      "Occassionally miss deadlines due to media procrastination",
                      "Frequent struggle (procrastinate constantly on phone)"
                    ].map((opt) => (
                      <button
                        key={opt}
                        onClick={() => handleInteractiveAssessmentClick(opt, "abilityToComplete")}
                        className={`py-3 px-3 rounded-xl border text-left text-xs font-semibold ${
                          assessmentAnswers.abilityToComplete === opt ? "bg-[#CDC1FF] text-[#2B2B2B] border-[#A294F9]" : "bg-white text-[#2B2B2B] border-[#CDC1FF]"
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {assessmentStep === 13 && (
                <div className="space-y-3">
                  <h3 className="text-sm uppercase font-black text-[#6F6F6F] tracking-wider leading-none">DAILY FLOW</h3>
                  <h2 className="text-lg font-black text-[#2B2B2B]">What best describes your general daily routine?</h2>
                  <div className="grid grid-cols-1 gap-2 pt-2">
                    {[
                      "Highly structured schedule with explicit times blocks",
                      "Flexible workflow - but have regular focus sessions",
                      "Chaotic, reactive, and highly variable"
                    ].map((opt) => (
                      <button
                        key={opt}
                        onClick={() => handleInteractiveAssessmentClick(opt, "dailyRoutine")}
                        className={`py-3 px-3 rounded-xl border text-left text-xs font-semibold ${
                          assessmentAnswers.dailyRoutine === opt ? "bg-[#CDC1FF] text-[#2B2B2B] border-[#A294F9]" : "bg-white text-[#2B2B2B] border-[#CDC1FF]"
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Navigation Action Buttons footer */}
          <div className="flex gap-4 pt-6">
            <button
              onClick={() => {
                if (assessmentStep > 0) {
                  setAssessmentStep(p => p - 1);
                } else {
                  setCurrentScreen("SMART_ONBOARDING");
                }
              }}
              className="flex-1 py-4 bg-white border border-[#CDC1FF] rounded-2xl font-bold text-xs text-[#6F6F6F]"
            >
              Back
            </button>

            {assessmentStep < 13 ? (
              <button
                onClick={() => setAssessmentStep(p => p + 1)}
                className="flex-1 py-4 bg-[#A294F9] text-white font-bold text-xs rounded-2xl hover:opacity-95 shadow-sm active:scale-95 transition"
              >
                Next Question
              </button>
            ) : (
              <button
                onClick={fetchAssessmentAnalysis}
                disabled={isGeneratingReport}
                className="flex-1 py-4 bg-gradient-to-r from-[#A294F9] to-[#CDC1FF] font-bold text-xs text-white rounded-2xl shadow-lg active:scale-95 transition flex justify-center items-center gap-2"
              >
                {isGeneratingReport ? (
                  <>
                    <RefreshCw size={14} className="animate-spin" />
                    Analyzing Habits...
                  </>
                ) : (
                  <>
                    <BrainCircuit size={14} />
                    Generate AI Report
                  </>
                )}
              </button>
            )}
          </div>
        </div>
      )}

      {/* 8. ASSESSMENT AI REPORT */}
      {currentScreen === "ASSESSMENT_REPORT" && assessmentReport && (
        <div className="flex-1 bg-[#F5EFFF] flex flex-col justify-between p-6 overflow-y-auto">
          <div className="space-y-5 text-left">
            <div className="text-center">
              <span className="text-[9px] font-black uppercase text-[#A294F9] bg-[#E5D9F2] px-3.5 py-1 rounded-full tracking-widest">
                AI Diagnostic Summary
              </span>
              <h2 className="text-2xl font-black text-[#2B2B2B] mt-1.5">Your SAAHA Report</h2>
            </div>

            {/* Score Ring Layout */}
            <div className="bg-white rounded-3xl p-5 border border-[#CDC1FF]/45 shadow-sm space-y-4">
              <div className="flex justify-around items-center">
                <div className="text-center">
                  <div className="w-18 h-18 rounded-full border-4 border-[#7DD87D]/30 flex items-center justify-center relative">
                    <div className="absolute inset-1 rounded-full border-2 border-dashed border-[#7DD87D]/10"></div>
                    <span className="text-xl font-extrabold text-[#2B2B2B]">{assessmentReport.wellbeingScore}%</span>
                  </div>
                  <span className="text-[10px] uppercase font-bold text-[#6F6F6F] mt-1 block">Wellbeing</span>
                </div>

                <div className="text-center">
                  <div className="w-18 h-18 rounded-full border-4 border-[#A294F9]/30 flex items-center justify-center">
                    <span className="text-xl font-extrabold text-[#2B2B2B]">{assessmentReport.focusScore}%</span>
                  </div>
                  <span className="text-[10px] uppercase font-bold text-[#6F6F6F] mt-1 block">Focus Span</span>
                </div>

                <div className="text-center">
                  <div className="w-18 h-18 rounded-full border-4 border-[#FFC857]/30 flex items-center justify-center">
                    <span className="text-xl font-extrabold text-[#2B2B2B]">{assessmentReport.productivityScore}%</span>
                  </div>
                  <span className="text-[10px] uppercase font-bold text-[#6F6F6F] mt-1 block">Efficiency</span>
                </div>
              </div>

              {/* Distraction metric bar */}
              <div className="pt-2 border-t border-[#F5EFFF] flex items-center justify-between text-xs font-semibold text-[#2B2B2B]">
                <div className="flex items-center gap-1.5">
                  <Activity size={14} className="text-[#FF6B6B]" />
                  <span>Distraction Friction:</span>
                </div>
                <span className={`px-2.5 py-0.5 rounded-full text-[10px] text-white font-bold ${
                  assessmentReport.distractionLevel === "High" ? "bg-[#FF6B6B]" : "bg-[#FFC857]"
                }`}>
                  {assessmentReport.distractionLevel}
                </span>
              </div>
            </div>

            {/* Summary paragraph */}
            <div className="bg-gradient-to-tr from-[#A294F9]/10 to-[#CDC1FF]/10 p-4.5 rounded-3xl border border-[#CDC1FF]/45">
              <h4 className="text-xs font-extrabold text-[#A294F9] uppercase flex items-center gap-1.5 mb-2">
                <BrainCircuit size={14} />
                SAAHA AI Analysis
              </h4>
              <p className="text-xs text-[#2B2B2B] leading-relaxed italic">
                "{assessmentReport.summary}"
              </p>
            </div>

            {/* Sleep Health Analysis */}
            <div className="bg-white p-4.5 rounded-3xl border border-[#CDC1FF]/40 shadow-xs space-y-1.5">
              <h4 className="text-[11px] font-extrabold text-[#6F6F6F] uppercase tracking-wide">Sleep Quality Impact</h4>
              <p className="text-xs text-[#2B2B2B] leading-relaxed">{assessmentReport.sleepHealth}</p>
            </div>

            {/* Insights bullet points */}
            <div className="bg-white p-4.5 rounded-3xl border border-[#CDC1FF]/40 shadow-xs space-y-2.5">
              <h4 className="text-[11px] font-extrabold text-[#6F6F6F] uppercase tracking-wide">Detected Screen Trends</h4>
              <div className="space-y-2">
                {assessmentReport.insights.map((ins, idx) => (
                  <div key={idx} className="flex gap-2 text-xs text-[#2B2B2B]">
                    <span className="text-[#A294F9] font-bold">●</span>
                    <span>{ins}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Recommendations checklist */}
            <div className="bg-white p-4.5 rounded-3xl border border-[#CDC1FF]/40 shadow-xs space-y-2.5">
              <h4 className="text-[11px] font-extrabold text-[#6F6F6F] uppercase tracking-wide">AI Recommendation Plan</h4>
              <div className="space-y-2">
                {assessmentReport.recommendations.map((rec, idx) => (
                  <div key={idx} className="flex gap-2 text-xs text-[#2B2B2B] items-start">
                    <CheckSquare size={14} className="text-[#7DD87D] shrink-0 mt-0.5" />
                    <span>{rec}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-8">
            <button
              onClick={() => {
                // Initialize the Goal Planner wizard setup screen directly from the diagnostic parameters
                setGoalWizardStep(1);
                setCurrentScreen("MAIN");
                setActiveTab("GOALS");
              }}
              className="w-full py-4 bg-[#A294F9] text-white font-bold text-xs rounded-2xl shadow-md hover:scale-95 transition flex justify-center items-center gap-2"
            >
              <span>Build Habit Plan Now</span>
              <ArrowRight size={14} />
            </button>
          </div>
        </div>
      )}

      {/* 9. MAIN INTERACTIVE CONTAINER */}
      {currentScreen === "MAIN" && (
        <div className="flex-1 flex flex-col justify-between overflow-hidden">
          
          {/* Active Tab screens renderer */}
          <div className="flex-1 overflow-y-auto flex flex-col h-full">
            
            {/* HOME VIEW SHORE */}
            {activeTab === "HOME" && (
              <div className="p-4 space-y-5 flex-1 bg-[#F5EFFF]">
                {/* Header Welcome banner with logo */}
                <div className="flex justify-between items-center bg-white/40 p-2 rounded-2xl border border-[#CDC1FF]/40">
                  <div className="flex items-center gap-2.5">
                    <div className="w-10 h-10 rounded-xl bg-white dark:bg-[#252525] p-1 flex items-center justify-center shadow-xs border border-[#CDC1FF]/20">
                      <SaahaLogo size={32} />
                    </div>
                    <div>
                      <h3 className="text-xs font-black text-[#2B2B2B]">SAAHA</h3>
                      <p className="text-[10px] text-[#6F6F6F] leading-none">{getDynamicGreetingFromTime()}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5 bg-white px-2.5 py-1 rounded-full shadow-xs">
                    <Flame size={12} className="text-[#FF6B6B] fill-[#FF6B6B]/20 animate-pulse" />
                    <span className="text-[10px] font-bold text-[#2B2B2B]">{profile.streak} Day habit streak</span>
                  </div>
                </div>

                {/* SAAHA Daily Recommendation Banner */}
                <div className="bg-gradient-to-r from-[#A294F9] to-[#CDC1FF] text-white p-4 rounded-3xl shadow-sm space-y-2 relative overflow-hidden">
                  <div className="absolute right-0 bottom-0 opacity-15 text-white">
                    <BrainCircuit size={100} />
                  </div>
                  <div className="flex items-center gap-1">
                    <Sparkles size={12} className="animate-spin text-white" />
                    <span className="text-[9px] uppercase font-bold tracking-widest text-white/90">Daily AI Advisor</span>
                  </div>
                  <p className="text-xs font-semibold leading-relaxed">
                    "Your AI Coach has a new recommendation for you, {preferredName}: studying or deep work requires unbroken cognitive blocks. Reclaim focus space by switching secondary media apps to grayscale."
                  </p>
                </div>

                {/* Active Goal Progess Ring Card */}
                {activePlan ? (
                  <div className="bg-white border border-[#CDC1FF]/50 p-4.5 rounded-3xl shadow-sm space-y-3">
                    <div className="flex justify-between items-start">
                      <div>
                        <span className="text-[9px] uppercase font-bold tracking-wider text-[#A294F9] bg-[#E5D9F2]/75 px-2.5 py-0.5 rounded-full inline-block mb-1">
                          Current Focus Target
                        </span>
                        <h4 className="text-xs font-black text-[#2B2B2B] leading-snug">{activePlan.goalTitle}</h4>
                      </div>
                      
                      {/* Countdown tag */}
                      <span className="text-[9px] font-extrabold text-[#FF6B6B] bg-[#FF6B6B]/10 px-2 py-0.5 rounded-full h-fit">
                        {goalDeadline}
                      </span>
                    </div>

                    {/* Progress percentage slider bar */}
                    <div>
                      {(() => {
                        const total = activePlan.dailyTasks.length;
                        const completed = activePlan.dailyTasks.filter(t => t.done).length;
                        const pct = total > 0 ? Math.round((completed / total) * 100) : 0;
                        return (
                          <div className="space-y-2">
                            <div className="flex justify-between items-center text-[10px]">
                              <span className="text-[#6F6F6F] font-bold">Progress Completed</span>
                              <span className="text-[#A294F9] font-black">{pct}% Done</span>
                            </div>
                            <div className="w-full bg-[#F5EFFF] h-2.5 rounded-full overflow-hidden">
                              <div className="bg-[#A294F9] h-2.5 transition-all duration-300" style={{ width: `${pct}%` }}></div>
                            </div>
                            {/* Encouragement prompt containing the preferred name */}
                            <p className="text-[10px] font-bold text-[#A294F9] dark:text-[#CDC1FF] mt-1 italic text-center">
                              {pct === 100 
                                ? `Great job, ${preferredName}! You've completed today's checklist. 🎉`
                                : pct > 0 
                                  ? `Keep going, ${preferredName}! You're making great progress.`
                                  : `Your AI Coach has a new recommendation for you, ${preferredName}.`}
                            </p>
                          </div>
                        );
                      })()}
                    </div>

                    {/* Daily Checklist tasks */}
                    <div className="pt-2.5 border-t border-[#F5EFFF] space-y-2">
                      <span className="text-[10px] font-bold uppercase text-[#6F6F6F]">Daily Tasks</span>
                      <div className="space-y-1.5">
                        {activePlan.dailyTasks.map((task) => (
                          <button
                            key={task.id}
                            onClick={() => handleToggleDailyTask(task.id)}
                            className="w-full flex items-center justify-between p-2.5 rounded-xl border border-[#CDC1FF]/20 bg-[#F5EFFF]/40 text-left hover:bg-slate-50 transition"
                          >
                            <span className={`text-[11px] truncate mr-2 ${task.done ? "line-through text-[#6F6F6F]" : "text-[#2B2B2B] font-medium"}`}>
                              {task.text}
                            </span>
                            <span className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ${
                              task.done ? "bg-[#7DD87D] border-[#7DD87D] text-white" : "border-[#CDC1FF] bg-white"
                            }`}>
                              {task.done && <Check size={10} />}
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="bg-white border border-[#CDC1FF]/50 p-6 rounded-3xl shadow-sm text-center space-y-3">
                    <span className="text-3xl">🎯</span>
                    <h4 className="text-xs font-bold text-[#2B2B2B]">No active tailored roadmaps found</h4>
                    <p className="text-[11px] text-[#6F6F6F]">Generate an AI target habit roadmap now to begin.</p>
                    <button
                      onClick={() => setActiveTab("GOALS")}
                      className="px-4 py-2 bg-[#A294F9] text-white text-[11px] font-bold rounded-xl active:scale-95 transition"
                    >
                      Construct Habit Goal
                    </button>
                  </div>
                )}

                {/* SAAHA Achievements list preview */}
                <div className="bg-white p-4 rounded-3xl border border-[#CDC1FF]/45 shadow-sm space-y-3.5">
                  <div className="flex justify-between items-center pb-2 border-b border-[#F5EFFF]">
                    <span className="text-xs font-black text-[#2B2B2B]">My Badges</span>
                    <button 
                      onClick={() => setActiveTab("PROFILE")}
                      className="text-[10px] font-bold text-[#A294F9]"
                    >
                      View All Badges
                    </button>
                  </div>

                  <div className="grid grid-cols-4 gap-2">
                    {badges.slice(0, 4).map((badge) => {
                      const isUnlocked = badge.unlockedAt !== null;
                      return (
                        <div 
                          key={badge.id}
                          className="flex flex-col items-center text-center p-1.5 rounded-xl bg-[#F5EFFF]/50"
                        >
                          <span className={`p-2 rounded-full mb-1 ${
                            isUnlocked ? "bg-[#CDC1FF] text-[#2B2B2B]" : "bg-slate-100 text-slate-300"
                          }`}>
                            <Award size={16} />
                          </span>
                          <span className="text-[9px] font-bold truncate w-full text-[#2B2B2B]">
                            {badge.title}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Focus Quick Session Launcher */}
                <div className="bg-gradient-to-tr from-[#CDC1FF]/30 to-white border border-[#CDC1FF]/45 p-4 rounded-3xl shadow-xs flex justify-between items-center">
                  <div>
                    <h4 className="text-xs font-bold text-[#2B2B2B]">Deep Focus Workspace</h4>
                    <p className="text-[10px] text-[#6F6F6F] mt-0.5">Start custom Pomodoro session</p>
                  </div>
                  <button
                    onClick={() => {
                      // Custom redirect to Focus Tab content inside dashboard
                      // This triggers Focus Timer visually
                      setCurrentScreen("MAIN");
                      // Switch to COACH or simulate coaching
                      // Wait, Focus is triggered inside Home tab. Let's switch directly
                      setActiveTab("COACH");
                      // No, Focus Mode is embedded. Let's make COACH acts as focus tab or let's place COACH tab, but wait, Focus mode fits in AI Goal plans or Profile?
                      // Wait! Bottom Navigation: Home, Goals, AI Coach, Learn, Profile.
                      // Where is Focus Mode? Focus mode is a main feature: "FOCUS MODE: Pomodoro, Deep Focus, Custom Timer, Ambient sounds, completed session".
                      // Let's place a toggleable Focus Workspace modal or subview inside the home tab!
                      // This is beautiful! Or we can toggle between home activities and timer.
                      // Let's add an active timer trigger in Home tab to launch FocusMode overlay screen!
                      // This is extremely high quality!
                      setLaunchFocusScreen(true);
                    }}
                    className="py-2.5 px-4 bg-[#A294F9] text-white text-[11px] font-extrabold rounded-xl shadow-xs hover:opacity-95 active:scale-95 transition"
                  >
                    Launch Focus
                  </button>
                </div>

                {/* SAAHA Quick Sunday Weekly Reflection */}
                <div className="bg-white border border-[#CDC1FF]/50 p-4.5 rounded-3xl shadow-sm text-left">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-xs font-black text-[#2B2B2B]">Sunday Reflection</span>
                    <span className="text-[10px] text-[#CDC1FF] font-black">Weekly</span>
                  </div>
                  <p className="text-xs text-[#6F6F6F]">Evaluate your habits, distractions, and generate SAAHA report card.</p>
                  <button
                    onClick={() => setShowWeeklyReflectionModal(true)}
                    className="w-full mt-3 py-2.5 bg-gradient-to-r from-[#E5D9F2] to-[#CDC1FF] text-[#2B2B2B] text-xs font-extrabold rounded-xl transition"
                  >
                    Open Reflection
                  </button>
                </div>
              </div>
            )}

            {/* GOALS VIEW SHORE */}
            {activeTab === "GOALS" && (
              <div className="p-4 space-y-4 bg-[#F5EFFF] flex-1 text-left">
                {goalWizardStep === 1 ? (
                  <div className="space-y-4 animate-fade-in">
                    <div>
                      <span className="text-[9px] font-black uppercase text-[#A294F9] bg-[#E5D9F2] px-3.5 py-1 rounded-full tracking-wider">
                        Goal Configuration
                      </span>
                      <h2 className="text-xl font-black text-[#2B2B2B] mt-1.5">What would you like to achieve?</h2>
                      <p className="text-xs text-[#6F6F6F]">Our SAAHA engine recommends tailored goals based on your occupation as a {userOccupation}.</p>
                    </div>

                    {/* Predefined Occupations goals */}
                    <div className="space-y-2">
                      <span className="text-[10px] font-bold text-[#6F6F6F] uppercase">Recommended for {userOccupation}s:</span>
                      <div className="grid grid-cols-1 gap-2">
                        {getGoalRecommendationsByOccupation().map((recGoal) => (
                          <button
                            key={recGoal}
                            onClick={() => {
                              setSelectedGoalOption(recGoal);
                              setCustomGoalTitle(recGoal);
                            }}
                            className={`p-3.5 rounded-xl border text-left text-xs font-bold transition flex justify-between items-center ${
                              selectedGoalOption === recGoal ? "bg-[#CDC1FF] border-[#A294F9] text-[#2B2B2B]" : "bg-white border-[#CDC1FF] text-[#2B2B2B] hover:bg-slate-50"
                            }`}
                          >
                            <span>{recGoal}</span>
                            {selectedGoalOption === recGoal && <Check size={14} className="text-[#A294F9]" />}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Create My Own Goal */}
                    <div className="bg-white rounded-2xl border border-[#CDC1FF]/60 p-4.5 space-y-2">
                      <span className="text-[10px] font-bold uppercase text-[#6F6F6F]">Create My Own Goal</span>
                      <input
                        type="text"
                        placeholder="e.g., Limit Snapchat usage during college blocks"
                        value={customGoalTitle}
                        onChange={(e) => {
                          setSelectedGoalOption("");
                          setCustomGoalTitle(e.target.value);
                        }}
                        className="w-full bg-[#F5EFFF] border border-[#CDC1FF] rounded-xl px-3 py-3 text-xs text-[#2B2B2B] focus:outline-none focus:ring-2 focus:ring-[#A294F9]/60 font-medium"
                      />
                    </div>

                    {/* Ask for deadline */}
                    <div className="bg-white rounded-2xl border border-[#CDC1FF]/60 p-4.5 space-y-2">
                      <span className="text-[10px] font-bold uppercase text-[#6F6F6F]">Select Target Duration</span>
                      <div className="grid grid-cols-3 gap-2">
                        {["7 Days", "15 Days", "21 Days", "30 Days", "60 Days", "90 Days"].map((dl) => (
                          <button
                            key={dl}
                            onClick={() => setGoalDeadline(dl)}
                            className={`py-2 px-1 text-[10px] font-bold rounded-lg border text-center transition ${
                              goalDeadline === dl ? "bg-[#A294F9] text-white border-[#A294F9]" : "bg-white text-[#2B2B2B] border-[#CDC1FF]"
                            }`}
                          >
                            {dl}
                          </button>
                        ))}
                      </div>
                    </div>

                    <button
                      onClick={() => {
                        if (!customGoalTitle.trim()) {
                          alert("Please specify or choose an target goal title first!");
                          return;
                        }
                        setGoalWizardStep(2);
                      }}
                      className="w-full py-4 bg-[#A294F9] text-white text-xs font-bold rounded-2xl shadow-md hover:scale-95 transition flex justify-center items-center gap-2"
                    >
                      <span>Continue to AI Planner</span>
                      <ArrowRight size={14} />
                    </button>
                  </div>
                ) : (
                  <div className="space-y-4 animate-fade-in">
                    <div>
                      <span className="text-[9px] font-black uppercase text-[#A294F9] bg-[#E5D9F2] px-3.5 py-1 tracking-wider rounded-full">
                        AI Goal Planner
                      </span>
                      <h2 className="text-xl font-black text-[#2B2B2B] mt-1.5">Tailor Your Routine</h2>
                      <p className="text-xs text-[#6F6F6F]">Our SAAHA engine compiles custom milestones depending on your availability answers.</p>
                    </div>

                    <div className="space-y-3 bg-white p-4.5 rounded-3xl border border-[#CDC1FF]/50 shadow-sm">
                      <div>
                        <label className="block text-[10px] font-bold text-[#6F6F6F] uppercase mb-1.5 px-1">How many daily hours can you commit?</label>
                        <select
                          value={goalAnswers.focusHours}
                          onChange={(e) => setGoalAnswers({ ...goalAnswers, focusHours: e.target.value })}
                          className="w-full bg-[#F5EFFF] border border-[#CDC1FF] rounded-xl px-3 py-2 text-xs text-[#2B2B2B] focus:outline-none"
                        >
                          <option>1 Hour</option>
                          <option>2 Hours</option>
                          <option>3 Hours</option>
                          <option>4+ Hours</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-[10px] font-bold text-[#6F6F6F] uppercase mb-1.5 px-1">Preferred study/detox time?</label>
                        <select
                          value={goalAnswers.preferredTime}
                          onChange={(e) => setGoalAnswers({ ...goalAnswers, preferredTime: e.target.value })}
                          className="w-full bg-[#F5EFFF] border border-[#CDC1FF] rounded-xl px-3 py-2 text-xs text-[#2B2B2B] focus:outline-none"
                        >
                          <option>Morning (6 am - 12 pm)</option>
                          <option>Afternoon (12 pm - 5 pm)</option>
                          <option>Evening (5 pm - 10 pm)</option>
                          <option>Late Bedtime buffer</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-[10px] font-bold text-[#6F6F6F] uppercase mb-1.5 px-1">Biggest weak points or obstacles?</label>
                        <input
                          type="text"
                          value={goalAnswers.weaknesses}
                          onChange={(e) => setGoalAnswers({ ...goalAnswers, weaknesses: e.target.value })}
                          className="w-full bg-[#F5EFFF] border border-[#CDC1FF] rounded-xl px-3.5 py-2.5 text-xs text-[#2B2B2B] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="flex gap-4 pt-4">
                      <button
                        onClick={() => setGoalWizardStep(1)}
                        className="flex-1 py-4 bg-white border border-[#CDC1FF] rounded-2xl font-bold text-xs text-[#6F6F6F]"
                      >
                        Back
                      </button>

                      <button
                        onClick={() => fetchGoalRoadmap(customGoalTitle)}
                        disabled={isGeneratingPlan}
                        className="flex-1 py-4 bg-gradient-to-r from-[#A294F9] to-[#CDC1FF] text-white font-bold text-xs rounded-2xl shadow-md hover:scale-95 transition flex justify-center items-center gap-1.5"
                      >
                        {isGeneratingPlan ? (
                          <>
                            <RefreshCw size={14} className="animate-spin" />
                            Drafting roadmap...
                          </>
                        ) : (
                          <>
                            <BrainCircuit size={14} />
                            Generate Roadmap
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* AI COACH VIEW SHORE */}
            {activeTab === "COACH" && (
              <AICoach userName={preferredName} userOccupation={profile.occupation} />
            )}

            {/* LEARN VIEW SHORE */}
            {activeTab === "LEARN" && (
              <div className="p-4 space-y-4 bg-[#F5EFFF] flex-1 text-left">
                <div>
                  <span className="text-[9px] font-black uppercase text-[#A294F9] bg-[#E5D9F2] px-3 py-1 rounded-full tracking-wider">
                    SAAHA Learning Hub
                  </span>
                  <h2 className="text-xl font-black text-[#2B2B2B] mt-1.5">Improve Your Digital Posture</h2>
                  <p className="text-xs text-[#6F6F6F]">Discover premium scientific frameworks behind visual fatigue, posture alignment, sleep delays, and mindful scroll traps.</p>
                </div>

                <div className="grid grid-cols-1 gap-3 pt-2">
                  {lessons.map((lesson) => (
                    <button
                      key={lesson.id}
                      onClick={() => {
                        setSelectedLesson(lesson);
                        setQuizSelectedOption(null);
                        setQuizSubmitted(false);
                      }}
                      className="w-full bg-white rounded-3xl p-4 border border-[#CDC1FF]/45 shadow-sm text-left hover:border-[#A294F9] transition flex gap-3 items-start relative overflow-hidden"
                    >
                      {/* Completion check */}
                      {lesson.completed && (
                        <div className="absolute top-0 right-0 bg-[#7DD87D]/10 text-[#7DD87D] text-[9px] font-black px-2.5 py-1 rounded-bl-2xl uppercase tracking-wider">
                          Passed ✓
                        </div>
                      )}

                      <div className="p-3 bg-[#F5EFFF] rounded-2xl text-[#A294F9] mt-1">
                        <BookOpen size={20} />
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <h4 className="text-xs font-black text-[#2B2B2B]">{lesson.title}</h4>
                        <p className="text-[10px] text-[#A294F9] font-semibold mt-0.5">{lesson.tagline}</p>
                        <p className="text-[11px] text-[#6F6F6F] mt-1.5 leading-relaxed line-clamp-2">
                          {lesson.shortExplanation}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* PROFILE VIEW SHORE */}
            {activeTab === "PROFILE" && (
              <div className="p-4 space-y-4 bg-[#F5EFFF] flex-1 text-left">
                {/* SAAHA Profile Header */}
                <div className="text-center pb-2 flex flex-col items-center">
                  <div className="flex items-center gap-1.5 bg-[#E5D9F2] px-3 py-1 rounded-full border border-[#CDC1FF]/20 shadow-sm animate-fade-in">
                    <SaahaLogo size={14} />
                    <span className="text-[10px] font-extrabold uppercase text-[#A294F9] tracking-wider">
                      SAAHA Profile Settings
                    </span>
                  </div>
                </div>

                {/* Visual Avatar Card */}
                <div className="bg-white p-5 rounded-3xl border border-[#CDC1FF]/45 shadow-sm text-center relative">
                  <div className="w-16 h-16 bg-gradient-to-tr from-[#A294F9] to-[#CDC1FF] rounded-full mx-auto flex items-center justify-center text-white text-2xl font-black shadow-md shadow-[#A294F9]/10">
                    {profile.name.substring(0, 2).toUpperCase()}
                  </div>
                  <h3 className="text-sm font-extrabold text-[#2B2B2B] mt-3">{profile.name}</h3>
                  <p className="text-[11px] text-[#6F6F6F]">{profile.email}</p>

                  <div className="grid grid-cols-2 gap-2 mt-4.5 pt-3 border-t border-[#F5EFFF]">
                    <div className="text-center p-2 rounded-xl bg-[#F5EFFF]/40">
                      <span className="text-sm font-black text-[#2B2B2B] block">
                        {profile.totalFocusHours.toFixed(1)} hrs
                      </span>
                      <span className="text-[9px] uppercase tracking-wider font-bold text-[#6F6F6F]">
                        Focus Logged
                      </span>
                    </div>

                    <div className="text-center p-2 rounded-xl bg-[#F5EFFF]/40">
                      <span className="text-sm font-black text-[#2B2B2B] block">
                        {profile.goalsCompletedCount + 1} Target
                      </span>
                      <span className="text-[9px] uppercase tracking-wider font-bold text-[#6F6F6F]">
                        Active Plans
                      </span>
                    </div>
                  </div>
                </div>

                {/* How should SAAHA call you / Preferred Name configuration */}
                <div className="bg-white p-5 rounded-3xl border border-[#CDC1FF]/45 shadow-sm space-y-3.5 text-left">
                  <div className="flex justify-between items-center pb-2 border-b border-[#F5EFFF]">
                    <div className="flex items-center gap-2">
                      <SmilePlus size={14} className="text-[#A294F9]" />
                      <h4 className="text-xs font-black text-[#2B2B2B]">How should SAAHA call you?</h4>
                    </div>
                  </div>

                  {!isEditingPreferredName ? (
                    <div className="flex justify-between items-center bg-[#F5EFFF]/40 p-3 rounded-2xl border border-[#CDC1FF]/15">
                      <div>
                        <span className="text-[9px] uppercase tracking-wider font-bold text-[#6F6F6F] block mb-0.5">Preferred Name</span>
                        <span className="text-xs font-black text-[#2B2B2B]">{preferredName}</span>
                      </div>
                      <button
                        onClick={() => {
                          setTempPreferredName(preferredName);
                          setPreferredNameError("");
                          setIsEditingPreferredName(true);
                        }}
                        className="p-1.5 hover:bg-[#CDC1FF]/25 dark:hover:bg-[#333] rounded-xl text-[#A294F9] transition active:scale-90"
                        title="Edit Preferred Name"
                        id="btn-edit-preferred-name"
                      >
                        <Edit size={14} />
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-3 p-1">
                      <div className="space-y-1">
                        <label className="text-[9px] uppercase tracking-wider font-bold text-[#6F6F6F] block">
                          Enter Preferred Name
                        </label>
                        <input
                          type="text"
                          value={tempPreferredName}
                          onChange={(e) => {
                            setTempPreferredName(e.target.value);
                            if (e.target.value.trim().length >= 2 && e.target.value.trim().length <= 30) {
                              setPreferredNameError("");
                            } else {
                              setPreferredNameError("Name must be between 2 and 30 characters.");
                            }
                          }}
                          className="w-full bg-[#F5EFFF]/60 dark:bg-[#1A1A1A] px-3 py-2 rounded-xl border border-[#CDC1FF]/40 text-xs font-bold text-[#2B2B2B] focus:outline-none focus:ring-1.5 focus:ring-[#A294F9] transition"
                          placeholder="How should we call you?"
                          autoFocus
                          id="input-preferred-name"
                        />
                        {preferredNameError && (
                          <p className="text-[9px] text-[#FF6B6B] font-semibold flex items-center gap-1 mt-1">
                            <AlertCircle size={10} />
                            {preferredNameError}
                          </p>
                        )}
                      </div>

                      <div className="flex gap-2">
                        <button
                          onClick={() => setIsEditingPreferredName(false)}
                          className="flex-1 py-2 bg-white border border-[#CDC1FF] rounded-xl text-[10px] font-black text-[#6F6F6F] hover:bg-slate-50 active:scale-95 transition"
                          id="btn-cancel-preferred-name"
                        >
                          Cancel
                        </button>
                        <button
                          onClick={() => {
                            const trimmed = tempPreferredName.trim();
                            if (trimmed.length < 2 || trimmed.length > 30) {
                              setPreferredNameError("Name must be between 2 and 30 characters.");
                              return;
                            }
                            setPreferredName(trimmed);
                            setIsEditingPreferredName(false);
                            triggerNotification(`Your preferred name was updated to ${trimmed}! 🧘‍♂️`);
                          }}
                          className="flex-1 py-2 bg-[#A294F9] text-white rounded-xl text-[10px] font-black hover:opacity-95 active:scale-95 transition"
                          id="btn-save-preferred-name"
                        >
                          Save
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                {/* Badges Achievements grid */}
                <div className="bg-white p-4.5 rounded-3xl border border-[#CDC1FF]/45 shadow-sm space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-black text-[#2B2B2B]">Achievements Chest</span>
                    <span className="text-[10px] text-[#A294F9] font-bold">
                      {badges.filter(b => b.unlockedAt).length} / {badges.length} Unlocked
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    {badges.map((b) => {
                      const isUnlocked = b.unlockedAt !== null;
                      return (
                        <div 
                          key={b.id}
                          className={`p-3 rounded-2xl border text-center relative ${
                            isUnlocked 
                              ? "bg-[#E5D9F2]/30 border-[#CDC1FF] text-[#2B2B2B]" 
                              : "bg-slate-50/50 border-slate-100 text-[#6F6F6F] opacity-75"
                          }`}
                        >
                          <Award size={18} className={`mx-auto mb-1.5 ${isUnlocked ? "text-[#A294F9]" : "text-slate-300"}`} />
                          <h4 className="text-[11px] font-black truncate">{b.title}</h4>
                          <p className="text-[9px] text-[#6F6F6F] leading-tight line-clamp-1 mt-0.5">{b.description}</p>
                          {isUnlocked && (
                            <span className="text-[8px] bg-[#7DD87D] text-white px-1.5 py-0.5 rounded-full absolute top-1 right-1 font-bold">
                              ✓
                            </span>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* SAAHA App Settings */}
                <div className="bg-white p-5 rounded-3xl border border-[#CDC1FF]/45 shadow-sm space-y-3.5">
                  <h4 className="text-xs font-black text-[#2B2B2B] pb-2 border-b border-[#F5EFFF]">Settings</h4>
                  
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-[#2B2B2B] font-semibold">Enable Push Notifications</span>
                    <input
                      type="checkbox"
                      checked={pushNotificationEnabled}
                      onChange={(e) => {
                        setPushNotificationEnabled(e.target.checked);
                        if(e.target.checked) triggerNotification("Notifications Enabled! 🔔");
                      }}
                      className="accent-[#A294F9] w-4 h-4 cursor-pointer"
                    />
                  </div>

                  <div className="flex justify-between items-center text-xs">
                    <span className="text-[#2B2B2B] font-semibold flex items-center gap-1.5">
                      <Moon size={14} className="text-[#A294F9]" />
                      <span>Complete Dark Mode</span>
                    </span>
                    <input
                      type="checkbox"
                      checked={darkMode}
                      onChange={(e) => {
                        setDarkMode(e.target.checked);
                        triggerNotification(e.target.checked ? "Dark Mode Enabled! 🌙" : "Light Mode Enabled! ☀️");
                      }}
                      className="accent-[#A294F9] w-4 h-4 cursor-pointer"
                    />
                  </div>

                  <div className="flex justify-between items-center text-xs">
                    <span className="text-[#2B2B2B] font-semibold">High Contrast Color Theme</span>
                    <input
                      type="checkbox"
                      checked={highContrastTheme}
                      onChange={(e) => setHighContrastTheme(e.target.checked)}
                      className="accent-[#A294F9] w-4 h-4 cursor-pointer"
                    />
                  </div>

                  <div className="pt-2">
                    <button 
                      onClick={() => {
                        setCurrentScreen("WELCOME");
                        triggerNotification("Logged out successfully");
                      }}
                      className="w-full flex items-center justify-center gap-2 py-3 bg-[#FF6B6B]/15 text-[#FF6B6B] hover:bg-[#FF6B6B]/25 text-xs font-extrabold rounded-2xl transition"
                    >
                      <LogOut size={14} />
                      <span>Log Out SAAHA Account</span>
                    </button>
                  </div>
                </div>

                {/* About SAAHA Page Panel */}
                <div className="bg-white p-5 rounded-3xl border border-[#CDC1FF]/45 shadow-sm space-y-4">
                  <div className="flex items-center gap-2 pb-2 border-b border-[#F5EFFF]">
                    <Info size={14} className="text-[#A294F9]" />
                    <h4 className="text-xs font-black text-[#2B2B2B]">About SAAHA</h4>
                  </div>
                  
                  <div className="flex flex-col items-center text-center space-y-2.5">
                    <div className="p-2.5 bg-[#F5EFFF] dark:bg-[#1E1E1E] rounded-2xl shadow-inner">
                      <SaahaLogo size={64} />
                    </div>
                    <div>
                      <h3 className="text-xs font-black text-[#2B2B2B] mb-0.5">SAAHA App</h3>
                      <p className="text-[10px] text-[#A294F9] uppercase tracking-widest font-black font-mono">Version 1.4.0 (MVP)</p>
                    </div>
                    <p className="text-[11px] text-[#6F6F6F] leading-relaxed">
                      SAAHA is your premium digital mindfulness advisor and habits coach, scientifically grounded and beautifully crafted using the Self-Awareness Habits App principles.
                    </p>
                    <div className="text-[9px] text-[#6F6F6F]/60 font-semibold uppercase tracking-widest pt-1">
                      © SAAHA, Inc.
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* SAAHA Persistent Bottom Tabs navigations bar */}
          <div className="bg-white border-t border-[#CDC1FF]/65 p-2 px-4 shadow-[0_-8px_20px_rgba(162,148,249,0.06)] flex justify-between items-center z-20">
            {[
              { id: "HOME", label: "Home", icon: Compass },
              { id: "GOALS", label: "Goals", icon: Target },
              { id: "COACH", label: "AI Coach", icon: SmilePlus },
              { id: "LEARN", label: "Learn", icon: Book },
              { id: "PROFILE", label: "Profile", icon: User }
            ].map((tab) => {
              const TabIcon = tab.icon;
              const isSelected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => {
                    setActiveTab(tab.id as any);
                    // Reset selected views
                    setSelectedLesson(null);
                    setGoalWizardStep(1);
                  }}
                  className="flex flex-col items-center gap-1 py-1.5 px-3 rounded-xl transition"
                >
                  <TabIcon 
                    size={20} 
                    className={`transition-colors ${
                      isSelected ? "text-[#A294F9] scale-110" : "text-[#6F6F6F]"
                    }`} 
                  />
                  <span className={`text-[9px] font-bold ${
                    isSelected ? "text-[#A294F9]" : "text-[#6F6F6F]"
                  }`}>
                    {tab.label}
                  </span>
                </button>
              );
            })}
          </div>

        </div>
      )}

      {/* 10. DETAILED LEARN LESSON SCREEN SLIDEOVER DRAWER */}
      {selectedLesson && (
        <div className="absolute inset-0 bg-[#F5EFFF] z-40 flex flex-col justify-between animate-fade-in text-left">
          <VisualTutorial
            lesson={selectedLesson}
            onBack={handleNextLessonQuizReset}
            onComplete={handleVisualTutorialComplete}
          />
        </div>
      )}

      {/* 11. SUNDAY WEEKLY REFLECTION POPOVER MODAL */}
      {showWeeklyReflectionModal && (
        <div className="absolute inset-0 bg-black/40 backdrop-blur-xs z-50 flex items-center justify-center p-3 animate-fade-in text-left">
          <div className="bg-[#F5EFFF] rounded-[32px] w-full max-w-[370px] p-5 border border-[#CDC1FF]/70 shadow-2xl space-y-4 max-h-[82vh] overflow-y-auto">
            <div className="flex justify-between items-start">
              <div>
                <span className="text-[9px] font-black uppercase text-[#A294F9] bg-[#E5D9F2] px-2.5 py-0.5 rounded-full tracking-wider">
                  Assess Progress
                </span>
                <h3 className="text-lg font-black text-[#2B2B2B] mt-1">Weekly Reflection</h3>
              </div>
              <button 
                onClick={() => {
                  setShowWeeklyReflectionModal(false);
                  setWeeklyReflectionReport(null);
                }}
                className="p-1.5 bg-white rounded-full text-[#6F6F6F]"
              >
                <X size={14} />
              </button>
            </div>

            {!weeklyReflectionReport ? (
              <form onSubmit={handleWeeklyReflectionSubmit} className="space-y-3.5 pt-1">
                <div>
                  <label className="block text-[10px] font-bold text-[#6F6F6F] uppercase mb-1 px-1">What went well this week?</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Cut bedtime scrolling by 3 days!"
                    value={reflectionAnswers.well}
                    onChange={(e) => setReflectionAnswers({ ...reflectionAnswers, well: e.target.value })}
                    className="w-full bg-white border border-[#CDC1FF] rounded-xl px-3 py-2.5 text-xs focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-[#6F6F6F] uppercase mb-1 px-1">What distracted you the most?</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Instagram Reels after lunch"
                    value={reflectionAnswers.distracted}
                    onChange={(e) => setReflectionAnswers({ ...reflectionAnswers, distracted: e.target.value })}
                    className="w-full bg-white border border-[#CDC1FF] rounded-xl px-3 py-2.5 text-xs focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-[#6F6F6F] uppercase mb-1 px-1">Did you complete your daily target roadmap?</label>
                  <select
                    value={reflectionAnswers.completedGoal}
                    onChange={(e) => setReflectionAnswers({ ...reflectionAnswers, completedGoal: e.target.value })}
                    className="w-full bg-white border border-[#CDC1FF] rounded-xl px-3 py-2.5 text-xs focus:outline-none"
                  >
                    <option value="all">Absolutely - Completed everything</option>
                    <option value="mostly">Mostly - Just missed isolated times</option>
                    <option value="half">Moderately - Completed around half</option>
                    <option value="little">Struggled - Phone habit was persistent</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-[#6F6F6F] uppercase mb-1 px-1">What needs to improve next week?</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Better notification rules"
                    value={reflectionAnswers.improvement}
                    onChange={(e) => setReflectionAnswers({ ...reflectionAnswers, improvement: e.target.value })}
                    className="w-full bg-white border border-[#CDC1FF] rounded-xl px-3 py-2.5 text-xs focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isGeneratingReflection}
                  className="w-full py-3.5 bg-[#A294F9] text-white font-bold text-xs rounded-2xl shadow-sm hover:opacity-95 transition flex justify-center items-center gap-1.5"
                >
                  {isGeneratingReflection ? (
                    <>
                      <RefreshCw size={12} className="animate-spin" />
                      Analyzing Habits...
                    </>
                  ) : (
                    <>
                      <BrainCircuit size={14} />
                      Generate AI Report Card
                    </>
                  )}
                </button>
              </form>
            ) : (
              <div className="space-y-4 pt-1 animate-fade-in text-left">
                {/* Score */}
                <div className="bg-white p-4 rounded-2xl border border-[#CDC1FF]/45 text-center space-y-1">
                  <span className="text-[10px] font-bold uppercase text-[#6F6F6F]">Weekly SAAHA Score</span>
                  <div className="text-4xl font-extrabold text-[#A294F9]">{weeklyReflectionReport.score}%</div>
                  <span className="text-[9px] text-[#7DD87D] font-bold">Stellar habit adaptation</span>
                </div>

                {/* AI Review text */}
                <div className="bg-gradient-to-r from-[#A294F9]/10 to-[#CDC1FF]/10 p-3.5 rounded-2xl border border-[#CDC1FF]/30">
                  <h4 className="text-[10px] font-bold text-[#A294F9] uppercase mb-1.5 flex items-center gap-1">
                    <BrainCircuit size={11} />
                    AI Advisor Feedback
                  </h4>
                  <p className="text-[11px] text-[#2B2B2B] leading-relaxed italic">
                    "{weeklyReflectionReport.aiFeedback}"
                  </p>
                </div>

                <div className="space-y-1 bg-white p-3.5 rounded-2xl text-[11px] text-[#2B2B2B] border border-[#CDC1FF]/40">
                  <span className="font-extrabold text-[#6F6F6F] block uppercase text-[9px]">Evaluation Summary</span>
                  <div>Well done: <span className="font-bold">{weeklyReflectionReport.well}</span></div>
                  <div>Obstacles encountered: <span className="font-bold text-[#FF6B6B]">{weeklyReflectionReport.distracted}</span></div>
                  <div>Weekly improvement target: <span className="font-bold">{weeklyReflectionReport.toImprove}</span></div>
                </div>

                <button
                  onClick={() => {
                    setShowWeeklyReflectionModal(false);
                    setWeeklyReflectionReport(null);
                    setReflectionAnswers({
                      well: "",
                      distracted: "",
                      completedGoal: "mostly",
                      improvement: ""
                    });
                  }}
                  className="w-full py-3 bg-[#7DD87D] text-white font-bold text-xs rounded-2xl shadow-sm transition"
                >
                  Got it, Keep balancing
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* 12. FULL SCREEN FOCUS WORKSPACE TIMER OVERLAY */}
      {launchFocusScreen && (
        <div className="absolute inset-0 bg-[#F5EFFF] z-50 flex flex-col">
          {/* Header Close tag */}
          <div className="p-4 bg-white border-b border-[#CDC1FF] flex items-center justify-between shadow-sm">
            <div className="flex items-center gap-1 text-xs text-[#2B2B2B] font-black">
              <Hourglass size={14} className="text-[#A294F9]" />
              <span>SAAHA Workspace</span>
            </div>
            
            <button
              onClick={() => setLaunchFocusScreen(false)}
              className="p-1 px-3 bg-[#F5EFFF] hover:bg-[#E5D9F2] text-[#2B2B2B] text-[10px] font-extrabold rounded-full transition"
            >
              Exit workspace
            </button>
          </div>

          <FocusMode onSessionComplete={handleFocusCompleted} />
        </div>
      )}

    </MobileContainer>
  );
}

// Minimal placeholder helper component to avoid React reference crash
function Sun(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={props.className}
    >
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2" />
      <path d="M12 20v2" />
      <path d="m4.93 4.93 1.41 1.41" />
      <path d="m17.66 17.66 1.41 1.41" />
      <path d="M2 12h2" />
      <path d="M20 12h2" />
      <path d="m6.34 17.66-1.41 1.41" />
      <path d="m19.07 4.93-1.41 1.41" />
    </svg>
  );
}

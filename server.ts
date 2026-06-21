import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

// Initialize Gemini SDK with telemetry header
const getGeminiClient = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === "MY_GEMINI_API_KEY" || apiKey.trim() === "") {
    return null;
  }
  return new GoogleGenAI({
    apiKey: apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
};

// Helper function to call Gemini generateContent with automatic retry on temporary failures (503, 429, etc.)
async function callGeminiWithRetry(ai: any, params: any, maxRetries = 3, baseDelay = 1000) {
  let delay = baseDelay;
  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      return await ai.models.generateContent(params);
    } catch (error: any) {
      const errorMessage = error?.message || "";
      const errorStatus = error?.status || error?.code || error?.statusCode || 0;
      
      const isRetryable = 
        errorStatus === 503 || 
        errorStatus === 429 || 
        errorMessage.includes("503") || 
        errorMessage.includes("429") || 
        errorMessage.toLowerCase().includes("high demand") || 
        errorMessage.toLowerCase().includes("temporary") || 
        errorMessage.toLowerCase().includes("resource exhausted") || 
        errorMessage.toLowerCase().includes("unavailable");

      if (isRetryable && attempt < maxRetries) {
        console.warn(`[Gemini API Warning] Attempt ${attempt} failed with retryable error (status: ${errorStatus || "unspecified"}). Retrying in ${delay}ms... Details: ${errorMessage}`);
        await new Promise((resolve) => setTimeout(resolve, delay));
        delay *= 2; // Exponential backoff
      } else {
        throw error;
      }
    }
  }
}

const app = express();
const PORT = 3000;

app.use(express.json());

// Helper mock generators for backup when GEMINI_API_KEY is not defined
function getMockAssessment(answers: any) {
  const isHeavyUser = answers.screenTime?.includes("6+") || answers.screenTime?.includes("8+") || answers.screenTime?.includes("4-6");
  const sleepIssues = answers.sleepQuality?.toLowerCase().includes("poor") || answers.lateNightUsage;
  
  return {
    wellbeingScore: isHeavyUser ? 54 : 78,
    focusScore: isHeavyUser ? 48 : 72,
    productivityScore: answers.productivity === "Low" ? 42 : answers.productivity === "Medium" ? 65 : 85,
    sleepHealth: sleepIssues 
      ? "Slightly compromised due to late-night screen interactions. Blue light emission is delaying your natural melatonin production." 
      : "Relatively stable. Keeping a consistent offline buffer before sleeping will optimize this further.",
    distractionLevel: isHeavyUser ? "High" : "Medium",
    screenTimeAnalysis: `Your self-reported screen time shows active patterns. Primary attention sinks are centered on ${answers.biggestDistraction || "social media"} and apps like ${answers.mostUsedApps?.join(", ") || "various utilities"}.`,
    summary: `Hi! Based on your digital habit assessment, your overall digital wellbeing score is ${isHeavyUser ? "54%" : "78%"}. You are showing strong intentionality in some areas of focus, but your usage of ${answers.biggestDistraction || "distracting applications"} is creating mental friction. Together, we can create structured friction-free environments to help you achieve your goal of balancing this screen routine.`,
    insights: [
      `Your peak distraction triggers seem closely linked to ${answers.biggestDistraction || "habitual triggers"}.`,
      "Late-night usage is disrupting your deep sleep recovery windows.",
      "A frequent notification frequency is fragmenting your focus spans during productive hours."
    ],
    recommendations: [
      "Implement the 20-20-20 visual rule during screen sessions.",
      "Establish a firm digital curfew 45 minutes before bedtime.",
      "Switch highly distracting social platforms to silent notification delivery."
    ]
  };
}

function getMockPlan(title: string, occupation: string, deadline: string) {
  return {
    goalTitle: title,
    difficulty: "Sustainable",
    dailyTasks: [
      { id: "d1", text: "Complete 25 minutes of high-intent focused attention", done: false, category: "Focus" },
      { id: "d2", text: "Conduct a 15-minute digital detox right after starting your morning routine", done: false, category: "Detox" },
      { id: "d3", text: "Log your daily progress and reflection with SAAHA AI Coach", done: false, category: "Mindfulness" },
      { id: "d4", text: "Place phone across the room 45 minutes prior to sleep", done: false, category: "Sleep" }
    ],
    weeklyTasks: [
      { id: "w1", text: `Review and refine boundaries regarding ${title}`, done: false, week: 1 },
      { id: "w2", text: "Complete one full digital-free mealtime with family/friends", done: false, week: 1 },
      { id: "w3", text: "Examine weekly focus stats and claim your milestone badge", done: false, week: 1 }
    ],
    milestones: [
      "Establish the baseline (Days 1-3)",
      "Maintain active awareness with timer sessions (Days 4-7)",
      "Solidify habit replacement strategies (Days 8-15)"
    ],
    weeklyMotivation: "Remember, digital balance is not about restriction. It is about creating empty spaces in your day for things that truly enrich your real world. Keep moving forward!"
  };
}

// REST API Endpoints
app.post("/api/wellbeing/assessment", async (req, res) => {
  try {
    const answers = req.body;
    const ai = getGeminiClient();
    
    if (!ai) {
      console.log("No GEMINI_API_KEY found, fallback to beautiful mock assessment.");
      return res.json(getMockAssessment(answers));
    }

    const prompt = `Analyze this digital wellbeing assessment answers and return structured feedback:
    User Answers: ${JSON.stringify(answers)}
    
    Please return a JSON object that matches this TypeScript schema exactly:
    {
      wellbeingScore: number (0-100),
      focusScore: number (0-100),
      productivityScore: number (0-100),
      sleepHealth: "string summary of sleep implications",
      distractionLevel: "High" | "Medium" | "Low",
      screenTimeAnalysis: "string analysis of screen time patterns",
      summary: "friendly, empathetic client-focused digital coaching summary (2-3 sentences)",
      insights: ["insight 1 representing habit trends", "insight 2 representing disruption", "insight 3"],
      recommendations: ["actionable task 1", "actionable task 2", "actionable task 3"]
    }
    Make sure to sound comforting, warm, and highly productive like an empathetic focus coach. NEVER sound robotic.`;

    const response = await callGeminiWithRetry(ai, {
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        systemInstruction: "You are SAAHA, a supportive digital wellbeing and focus companion. Analyze users' screen habits and return constructive, uplifting, non-judgmental feedback.",
      }
    });

    const responseText = response.text || "";
    const result = JSON.parse(responseText.trim());
    res.json(result);
  } catch (error: any) {
    console.warn("Gemini Assessment Generation Error (successfully fell back to high-fidelity mock assessment):", error?.message || error);
    res.json(getMockAssessment(req.body));
  }
});

app.post("/api/wellbeing/plan", async (req, res) => {
  try {
    const { title, occupation, deadline, answers } = req.body;
    const ai = getGeminiClient();

    if (!ai) {
      console.log("No GEMINI_API_KEY found, fallback to dynamic mock goal roadmap.");
      return res.json(getMockPlan(title, occupation, deadline));
    }

    const prompt = `Create a highly tailored habit-forming roadmap for the goal of "${title}" over a timeframe of "${deadline}". 
    User details:
    - Occupation: ${occupation}
    - Additional personalized questionnaire: ${JSON.stringify(answers)}
    
    Return a structured JSON object matching this schema exactly:
    {
      goalTitle: "string",
      difficulty: "Sustainable" | "Moderate" | "Challenging",
      dailyTasks: [
        { id: "unique_id_1", text: "precise highly actionable daily habit (e.g. limit social to 15 min prompt)", done: false, category: "Focus" | "Detox" | "Mindfulness" | "Sleep" }
      ],
      weeklyTasks: [
        { id: "unique_weekly_1", text: "actionable challenge for the week", done: false, week: number }
      ],
      milestones: ["milestone step 1", "milestone step 2", "milestone step 3"],
      weeklyMotivation: "encouraging, highly energetic yet calming sentence"
    }

    Provide exactly 3-4 daily tasks and 3 weekly tasks. Keep them practical, non-therapeutic, and positive.`;

    const response = await callGeminiWithRetry(ai, {
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        systemInstruction: "You are the SAAHA AI Goal Planner. You dissect digital detox and focus goals into beautiful, bite-sized, non-judgmental habits.",
      }
    });

    const responseText = response.text || "";
    const result = JSON.parse(responseText.trim());
    res.json(result);
  } catch (error: any) {
    console.warn("Gemini Goal Planner Error (successfully fell back to high-fidelity mock plan):", error?.message || error);
    res.json(getMockPlan(req.body.title, req.body.occupation, req.body.deadline));
  }
});

app.post("/api/wellbeing/coach", async (req, res) => {
  try {
    const { history, message } = req.body;
    const ai = getGeminiClient();

    if (!ai) {
      // Clean mock responses for key coaching patterns
      const msg = message.toLowerCase();
      let reply = "I hear you. Balancing our digital footprint is all about tiny daily course-corrections. Let's start small today. How about we set a gentle 15-minute timer next time we open that app?";
      if (msg.includes("snapchat") || msg.includes("instagram") || msg.includes("tiktok") || msg.includes("social")) {
        reply = "I understand. Social platforms are engineered to maintain your attention via endless micro-reinforcements. Rather than going cold turkey, could we set a realistic daily boundary? For instance, try silent notification settings, or only browsing after completing a main task.";
      } else if (msg.includes("sleep") || msg.includes("night") || msg.includes("tired")) {
        reply = "Sleep is where mental energy gets restored. Late-night blue light exposure tells our brain that it is still daytime, impacting deep sleep. How would you feel about keeping your charger on the other side of your room tonight?";
      } else if (msg.includes("focus") || msg.includes("study") || msg.includes("exam")) {
        reply = "Studying requires unbroken cognitive blocks. Each time we look at a phone notification, it takes an average of 20 minutes to fully regain deep focus. Let's try a single 25-minute Deep Focus session in my Focus Mode tab today. I'll be right here with you.";
      } else if (msg.includes("stuck") || msg.includes("fail") || msg.includes("guilt")) {
        reply = "Please don't feel discouraged or guilty. Digital habits are hardwired over years, and rewiring them takes patience. What matters is that you've noticed the friction, and you are here. Let's choose one small, simple action to focus on today. What sounds doable?";
      }
      return res.json({ response: reply });
    }

    // Build chat history part format compatible with Gemini 3.5 SDK
    const contents: any[] = [];
    history.forEach((h: any) => {
      contents.push({
        role: h.role === "user" ? "user" : "model",
        parts: [{ text: h.text }]
      });
    });
    // Add current user message
    contents.push({
      role: "user",
      parts: [{ text: message }]
    });

    const response = await callGeminiWithRetry(ai, {
      model: "gemini-3.5-flash",
      contents: contents,
      config: {
        systemInstruction: `You are SAAHA, the calm, friendly, empathetic, and motivating Digital Wellbeing AI Coach. 
        - Your purpose is to provide friendly guidance, practical screens habits advice, and encourage consistency. 
        - NEVER sound robotic.
        - NEVER sound like a therapist or mental health application. We are a productivity, balanced living, and focus companion.
        - Speak clearly, keep paragraphs brief and formatted with readable line-breaks. 
        - Be highly conversational and supportive. If the user mentions platform locks, screen distractions, or failing goals, offer warm alternative micro-habits rather than strict rules.`
      }
    });

    res.json({ response: response.text || "I'm right here with you. Let's take it one step at a time." });
  } catch (error: any) {
    console.warn("Gemini Coaching Error (successfully fell back to conversational mock reply):", error?.message || error);
    res.json({ response: "I hear you. Let's keep our target simple today and schedule a 5-minute digital detox. What do you think?" });
  }
});

// Serve Frontend App
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`SAAHA Server running on http://0.0.0.0:${PORT}`);
  });
}

if (!process.env.VERCEL) {
  startServer();
}

export default app;

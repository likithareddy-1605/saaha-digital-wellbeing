import React, { useRef, useEffect } from "react";
import { Message } from "../types";
import { Send, Smile, Info, Compass, HelpCircle, ArrowRight, Zap, RefreshCw } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface AICoachProps {
  userOccupation: string;
  userName: string;
}

export default function AICoach({ userOccupation, userName }: AICoachProps) {
  const [messages, setMessages] = React.useState<Message[]>([
    {
      id: "init",
      role: "model",
      text: `Welcome inside your SAAHA sanctuary, ${userName}. 🧘‍♂️\n\nI'm your digital wellness companion. Think of me as a non-judgmental partner to help you carve out high-intent hours, silent digital traps, and find comfortable screen boundaries.\n\nWhat distraction or habit has been taxing your energy the most today? Let's talk about it.`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [inputText, setInputText] = React.useState("");
  const [isLoading, setIsLoading] = React.useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Suggested wellness prompts
  const suggestions = [
    { text: "My screen time is high", icon: Zap },
    { text: "I open Instagram too often", icon: Compass },
    { text: "I feel tired and can't focus", icon: HelpCircle },
    { text: "My sleep is super irregular", icon: Smile }
  ];

  const handleSuggestionClick = (text: string) => {
    sendMessage(text);
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const sendMessage = async (textToSend?: string) => {
    const rawText = textToSend || inputText;
    if (!rawText.trim() || isLoading) return;

    const userMsg: Message = {
      id: `m-${Date.now()}`,
      role: "user",
      text: rawText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setInputText("");
    setIsLoading(true);

    try {
      // Build brief chat history to send to server proxy
      // Convert current messages to expected server architecture
      const history = messages.slice(-5).map(m => ({
        role: m.role,
        text: m.text
      }));

      const res = await fetch("/api/wellbeing/coach", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ history, message: rawText })
      });

      const data = await res.json();
      
      const responseMsg: Message = {
        id: `r-${Date.now()}`,
        role: "model",
        text: data.response || "I am right here besides you. Tomorrow is another step towards balance.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      
      setMessages(prev => [...prev, responseMsg]);
    } catch (e) {
      console.error(e);
      // Fallback response block
      const fallbackMsg: Message = {
        id: `r-${Date.now()}`,
        role: "model",
        text: "I hear you, and appreciate you sharing this with me. Making behavioral shifts towards tech is always a non-linear process. Let's set a simple goal together: would putting your screen to flight-mode 15 minutes earlier than yesterday feel attainable to you?",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, fallbackMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      sendMessage();
    }
  };

  return (
    <div className="flex flex-col h-full bg-[#F5EFFF]">
      {/* Premium Coach Header */}
      <div className="p-4 bg-white border-b border-[#CDC1FF] flex items-center justify-between shadow-sm sticky top-0 z-10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-[#A294F9] flex items-center justify-center text-white font-bold text-lg shadow-[0_4px_12px_rgba(162,148,249,0.3)]">
            S
          </div>
          <div>
            <h4 className="font-bold text-sm text-[#2B2B2B]">SAAHA Coach</h4>
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#7DD87D] animate-pulse"></span>
              <span className="text-[10px] text-[#6F6F6F]">Calm & Listening</span>
            </div>
          </div>
        </div>
        <div className="text-[#A294F9] opacity-80 cursor-pointer hover:opacity-100 transition-opacity">
          <Info size={18} />
        </div>
      </div>

      {/* Messages Scroll Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((m) => {
          const isUser = m.role === "user";
          return (
            <div
              key={m.id}
              className={`flex ${isUser ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-[85%] rounded-[20px] px-4 py-3 text-xs md:text-sm shadow-sm leading-relaxed ${
                  isUser
                    ? "bg-[#A294F9] text-white rounded-br-none"
                    : "bg-white text-[#2B2B2B] rounded-bl-none border border-[#CDC1FF]/45"
                }`}
              >
                <div className="whitespace-pre-wrap">{m.text}</div>
                <div
                  className={`text-[9px] mt-1.5 text-right ${
                    isUser ? "text-white/70" : "text-[#6F6F6F]"
                  }`}
                >
                  {m.timestamp}
                </div>
              </div>
            </div>
          );
        })}

        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-white border border-[#CDC1FF]/45 rounded-[20px] rounded-bl-none px-4 py-3 shadow-sm">
              <div className="flex gap-1 items-center py-2 px-1">
                <span className="w-2 h-2 rounded-full bg-[#A294F9] animate-bounce" style={{ animationDelay: '0ms' }}></span>
                <span className="w-2 h-2 rounded-full bg-[#A294F9] animate-bounce" style={{ animationDelay: '150ms' }}></span>
                <span className="w-2 h-2 rounded-full bg-[#A294F9] animate-bounce" style={{ animationDelay: '300ms' }}></span>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Coach Actionable Recommendations & Suggestions */}
      {messages.length < 3 && (
        <div className="px-4 pb-2 bg-gradient-to-t from-[#F5EFFF] to-transparent">
          <p className="text-[10px] uppercase font-bold text-[#6F6F6F] mb-1 px-1">Suggested Starting Points</p>
          <div className="grid grid-cols-2 gap-2">
            {suggestions.map((s, idx) => {
              const Icon = s.icon;
              return (
                <button
                  key={idx}
                  onClick={() => handleSuggestionClick(s.text)}
                  className="bg-white hover:bg-[#E5D9F2]/40 active:bg-[#E5D9F2]/70 text-[#2B2B2B] text-[11px] font-medium p-2 rounded-xl border border-[#CDC1FF]/40 text-left flex items-center gap-2 transition"
                >
                  <Icon size={12} className="text-[#A294F9]" />
                  <span className="truncate">{s.text}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Bottom Input Area */}
      <div className="p-3 bg-white border-t border-[#CDC1FF]/60 flex items-center gap-2">
        <input
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Type your reflection or obstacle here..."
          className="flex-1 bg-[#F5EFFF] px-4 py-3 rounded-full text-xs text-[#2B2B2B] placeholder-[#6F6F6F]/60 border border-[#CDC1FF]/50 focus:outline-none focus:ring-2 focus:ring-[#A294F9]/60"
        />
        <button
          onClick={() => sendMessage()}
          disabled={!inputText.trim() || isLoading}
          className="p-3 rounded-full bg-[#A294F9] text-white disabled:opacity-40 shadow-sm active:scale-95 transition"
        >
          <Send size={14} />
        </button>
      </div>
    </div>
  );
}

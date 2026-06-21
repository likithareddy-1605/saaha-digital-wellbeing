import React, { useState, useEffect } from "react";
import { Play, Pause, RotateCcw, Volume2, VolumeX, ShieldCheck, Hourglass, Award, Sparkles, CheckCircle2 } from "lucide-react";
import { FocusSession } from "../types";

interface FocusModeProps {
  onSessionComplete: (duration: number, type: string, mode: string) => void;
}

export default function FocusMode({ onSessionComplete }: FocusModeProps) {
  const [timerType, setTimerType] = useState<"Pomodoro" | "Deep Focus" | "Custom">("Pomodoro");
  const [minutes, setMinutes] = useState(25);
  const [seconds, setSeconds] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const [completedCount, setCompletedCount] = useState(0);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [selectedSound, setSelectedSound] = useState<string>("Rainfall");
  
  // Custom picker minute state
  const [customRange, setCustomRange] = useState(15);

  const ambientSounds = ["Rainfall", "Cosmic Resonance", "Forest Wind", "Cafe White Noise"];

  // Handle timer type switch resets
  useEffect(() => {
    setIsActive(false);
    if (timerType === "Pomodoro") {
      setMinutes(25);
      setSeconds(0);
    } else if (timerType === "Deep Focus") {
      setMinutes(45);
      setSeconds(0);
    } else {
      setMinutes(customRange);
      setSeconds(0);
    }
  }, [timerType, customRange]);

  // Main countdown logical effect
  useEffect(() => {
    let interval: any = null;
    if (isActive) {
      interval = setInterval(() => {
        if (seconds > 0) {
          setSeconds(seconds - 1);
        } else if (seconds === 0) {
          if (minutes === 0) {
            // Completed!
            handleSessionCompleted();
            clearInterval(interval);
          } else {
            setMinutes(minutes - 1);
            setSeconds(59);
          }
        }
      }, 1000);
    } else {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isActive, minutes, seconds]);

  const toggleTimer = () => {
    setIsActive(!isActive);
  };

  const resetTimer = () => {
    setIsActive(false);
    if (timerType === "Pomodoro") {
      setMinutes(25);
    } else if (timerType === "Deep Focus") {
      setMinutes(45);
    } else {
      setMinutes(customRange);
    }
    setSeconds(0);
  };

  const handleSessionCompleted = () => {
    setIsActive(false);
    let originalDuration = 25;
    if (timerType === "Deep Focus") originalDuration = 45;
    if (timerType === "Custom") originalDuration = customRange;

    setMinutes(originalDuration);
    setSeconds(0);
    setCompletedCount(prev => prev + 1);
    
    // Play sound notification if API available (simulated or real chime)
    try {
      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.type = "sine";
      osc.frequency.setValueAtTime(587.33, audioCtx.currentTime); // D5
      osc.frequency.setValueAtTime(880, audioCtx.currentTime + 0.15); // A5
      gain.gain.setValueAtTime(0.2, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.5);
      osc.start();
      osc.stop(audioCtx.currentTime + 0.5);
    } catch (e) {
      // Audio fallback safe
    }

    onSessionComplete(originalDuration, timerType, selectedSound);
  };

  // Immediate completion shortcut for demo / testing ease
  const handleInstantComplete = () => {
    handleSessionCompleted();
  };

  return (
    <div className="flex-1 p-4 bg-[#F5EFFF] flex flex-col justify-between overflow-y-auto">
      {/* Upper Area */}
      <div>
        {/* Module Title */}
        <div className="text-center mb-4">
          <span className="text-[10px] font-bold tracking-wider text-[#A294F9] uppercase bg-[#E5D9F2] px-3 py-1 rounded-full">
            Intention Zone
          </span>
          <h2 className="text-xl font-extrabold text-[#2B2B2B] mt-1.5">Focus Workspace</h2>
          <p className="text-xs text-[#6F6F6F] mt-0.5">Let’s enter high-intent space without notification friction.</p>
        </div>

        {/* Mode Selector Tabs */}
        <div className="bg-white p-1 rounded-2xl flex items-center justify-between border border-[#CDC1FF]/40 mb-6 shadow-sm">
          {(["Pomodoro", "Deep Focus", "Custom"] as const).map((type) => (
            <button
              key={type}
              onClick={() => setTimerType(type)}
              className={`flex-1 py-2 px-1 text-xs font-semibold rounded-xl transition-all ${
                timerType === type
                  ? "bg-[#A294F9] text-white shadow-sm"
                  : "text-[#6F6F6F] hover:text-[#2B2B2B]"
              }`}
            >
              {type}
            </button>
          ))}
        </div>

        {/* Custom Timer Input if Custom selected */}
        {timerType === "Custom" && (
          <div className="bg-white/80 border border-[#CDC1FF]/50 p-3 rounded-2xl mb-6 shadow-sm text-center">
            <span className="text-xs text-[#6F6F6F] font-medium block mb-2">Duration: {customRange} minutes</span>
            <input
              type="range"
              min={5}
              max={120}
              step={5}
              value={customRange}
              disabled={isActive}
              onChange={(e) => setCustomRange(Number(e.target.value))}
              className="w-full accent-[#A294F9]"
            />
          </div>
        )}

        {/* Primary Timer Visual Countdown Display */}
        <div className="relative w-56 h-56 mx-auto mb-6 flex flex-col items-center justify-center bg-white rounded-full border-4 border-[#CDC1FF]/65 shadow-[0_12px_30px_rgba(162,148,249,0.15)] overflow-hidden">
          {/* Circular active gradient glow ring */}
          <div className={`absolute inset-1 rounded-full border-2 border-dashed border-[#A294F9]/40 ${isActive ? "animate-spin" : ""}`} style={{ animationDuration: "120s" }}></div>
          
          <span className="text-5xl font-extrabold text-[#2B2B2B] tracking-tight tabular-nums select-none">
            {String(minutes).padStart(2, "0")}:{String(seconds).padStart(2, "0")}
          </span>
          
          <span className="text-[10px] uppercase font-bold text-[#6F6F6F] tracking-wide mt-1.5 flex items-center gap-1">
            <Hourglass size={10} className="text-[#A294F9] animate-pulse" />
            {timerType} Session
          </span>

          {isActive && (
            <button 
              onClick={handleInstantComplete}
              className="absolute bottom-4 bg-[#E5D9F2]/80 hover:bg-[#E5D9F2] text-[#A294F9] text-[9px] font-bold px-2 py-1 rounded-full transition active:scale-95"
            >
              Skip to Complete
            </button>
          )}
        </div>

        {/* Play/Pause Control Buttons */}
        <div className="flex justify-center items-center gap-4 mb-6">
          <button
            onClick={resetTimer}
            className="p-3 bg-white hover:bg-slate-50 border border-[#CDC1FF]/40 text-[#6F6F6F] rounded-full shadow-sm active:scale-95 transition"
            title="Reset Session"
          >
            <RotateCcw size={16} />
          </button>

          <button
            onClick={toggleTimer}
            className={`px-8 py-3.5 rounded-full font-bold text-sm shadow-[0_6px_20px_rgba(162,148,249,0.35)] flex items-center gap-2 text-white active:scale-95 transition-all ${
              isActive 
                ? "bg-[#FF6B6B] shadow-[0_6px_20px_rgba(255,107,107,0.3)]" 
                : "bg-[#A294F9]"
            }`}
          >
            {isActive ? (
              <>
                <Pause size={16} /> Pause Space
              </>
            ) : (
              <>
                <Play size={16} /> Start Focus
              </>
            )}
          </button>
        </div>

        {/* Ambient Simulated Audios Soundboard list */}
        <div className="bg-white p-4 rounded-3xl border border-[#CDC1FF]/50 shadow-sm">
          <div className="flex items-center justify-between mb-3 pb-2 border-b border-[#F5EFFF]">
            <div className="flex items-center gap-2">
              <span className="p-1.5 bg-[#F5EFFF] rounded-xl">
                {soundEnabled ? <Volume2 size={14} className="text-[#A294F9]" /> : <VolumeX size={14} className="text-[#6F6F6F]" />}
              </span>
              <span className="text-xs font-bold text-[#2B2B2B]">Ambient Sounds</span>
            </div>
            
            <button
              onClick={() => setSoundEnabled(!soundEnabled)}
              className={`text-[10px] font-bold px-2 py-1 rounded-lg transition-colors ${
                soundEnabled 
                  ? "bg-[#7DD87D]/10 text-[#7DD87D]" 
                  : "bg-slate-100 text-[#6F6F6F]"
              }`}
            >
              {soundEnabled ? "Enabled" : "Muted"}
            </button>
          </div>

          <div className="grid grid-cols-2 gap-2">
            {ambientSounds.map((sound) => (
              <button
                key={sound}
                onClick={() => {
                  setSelectedSound(sound);
                  setSoundEnabled(true);
                }}
                className={`py-2 px-2 text-[10px] font-semibold rounded-xl text-left truncate transition ${
                  selectedSound === sound && soundEnabled
                    ? "bg-[#CDC1FF] text-[#2B2B2B] border border-[#A294F9]/30"
                    : "bg-[#F5EFFF]/75 text-[#6F6F6F] hover:bg-[#E5D9F2]/50"
                }`}
              >
                ● {sound}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Statistics Row Bottom */}
      <div className="mt-4 pt-3 border-t border-[#CDC1FF]/40">
        <div className="bg-[#E5D9F2]/60 rounded-2xl p-3 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Award size={18} className="text-[#A294F9] fill-[#A294F9]/20" />
            <div>
              <span className="text-[10px] text-[#6F6F6F] block leading-none font-medium">Session counter</span>
              <span className="text-xs font-extrabold text-[#2B2B2B]">{completedCount} Completed Today</span>
            </div>
          </div>
          <div className="flex items-center gap-1.5 text-[10px] font-bold text-[#7DD87D] bg-white px-2 py-1 rounded-full shadow-xs">
            <ShieldCheck size={12} className="text-[#7DD87D]" />
            Streak Active
          </div>
        </div>
      </div>
    </div>
  );
}

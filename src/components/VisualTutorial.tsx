import React, { useState } from "react";
import { 
  ChevronLeft, 
  ChevronRight, 
  BookOpen, 
  Moon, 
  Zap, 
  Sun, 
  ShieldAlert, 
  SunMoon, 
  BellOff, 
  UserCheck, 
  Activity, 
  CloudMoon, 
  BatteryCharging, 
  Navigation,
  Clock,
  Sparkles,
  Award,
  CheckCircle2,
  XCircle,
  Smartphone,
  Eye,
  HelpCircle
} from "lucide-react";
import { LearnLesson } from "../types";

// Dynamic SVG Illustrator Component for SAAHA visual lessons
function StepIllustration({ visualId }: { visualId: string }) {
  // Common theme color classes
  const mainLavender = "#A294F9";
  const lightPurple = "#CDC1FF";
  const softBg = "#F5EFFF";
  const darkGray = "#2B2B2B";
  const textMuted = "#6F6F6F";
  const softGreen = "#7DD87D";
  const warningRed = "#FF6B6B";

  switch (visualId) {
    // 1. READING MODE
    case "settings_gear":
      return (
        <svg viewBox="0 0 200 200" className="w-48 h-48 mx-auto animate-pulse">
          <circle cx="100" cy="100" r="80" fill={softBg} />
          <circle cx="100" cy="100" r="45" fill="none" stroke={lightPurple} strokeWidth="8" strokeDasharray="12 6" />
          {/* Animated Gear rotating */}
          <path d="M100 25 L100 45 M100 155 L100 175 M25 100 L45 100 M155 100 L175 100 M47 47 L61 61 M139 139 L153 153 M47 139 L61 125 M139 47 L153 61" stroke={mainLavender} strokeWidth="12" strokeLinecap="round" />
          <circle cx="100" cy="100" r="30" fill="white" stroke={mainLavender} strokeWidth="8" />
          <circle cx="100" cy="100" r="10" fill={mainLavender} />
        </svg>
      );
    case "display_settings":
      return (
        <svg viewBox="0 0 200 200" className="w-48 h-48 mx-auto">
          {/* Phone Frame */}
          <rect x="50" y="20" width="100" height="160" rx="20" fill="white" stroke={lightPurple} strokeWidth="6" />
          <rect x="58" y="32" width="84" height="136" rx="12" fill={softBg} />
          {/* Display Slider */}
          <rect x="70" y="60" width="60" height="8" rx="4" fill="white" stroke={lightPurple} strokeWidth="2" />
          <circle cx="115" cy="64" r="10" fill={mainLavender} className="animate-bounce" />
          {/* Sun icon */}
          <circle cx="100" cy="110" r="18" fill="none" stroke={mainLavender} strokeWidth="4" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
            <line
              key={angle}
              x1={100 + 26 * Math.cos((angle * Math.PI) / 180)}
              y1={110 + 26 * Math.sin((angle * Math.PI) / 180)}
              x2={100 + 34 * Math.cos((angle * Math.PI) / 180)}
              y2={110 + 34 * Math.sin((angle * Math.PI) / 180)}
              stroke={mainLavender}
              strokeWidth="4"
              strokeLinecap="round"
            />
          ))}
        </svg>
      );
    case "reading_select":
      return (
        <svg viewBox="0 0 200 200" className="w-48 h-48 mx-auto">
          <circle cx="100" cy="100" r="80" fill="#fff9e6" className="animate-pulse" />
          {/* Book Open */}
          <path d="M40 70 C40 50, 90 50, 100 65 C110 50, 160 50, 160 70 L160 145 C160 125, 110 125, 100 140 C90 125, 40 125, 40 145 Z" fill="white" stroke={mainLavender} strokeWidth="6" />
          <path d="M100 65 L100 140" stroke={mainLavender} strokeWidth="4" />
          {/* Glowing amber light rays representing soft reading eyes */}
          <path d="M60 90 L85 90 M60 110 L85 110 M115 90 L140 90 M115 110 L140 110" stroke="#f6cd61" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );
    case "reading_toggle":
      return (
        <svg viewBox="0 0 200 200" className="w-48 h-48 mx-auto">
          <circle cx="100" cy="100" r="85" fill={softBg} />
          {/* Switch Box Container */}
          <rect x="40" y="75" width="120" height="50" rx="25" fill={mainLavender} />
          {/* Connected state switch button */}
          <circle cx="130" cy="100" r="30" fill="white" stroke={lightPurple} strokeWidth="4" className="animate-pulse" />
          <circle cx="130" cy="100" r="14" fill={softGreen} />
          <text x="100" y="156" fill={darkGray} className="text-xs font-black" textAnchor="middle">
            ACTIVE ON ✓
          </text>
        </svg>
      );
    case "reading_compare":
      return (
        <svg viewBox="0 0 240 200" className="w-56 h-48 mx-auto">
          {/* White Screen Side (Blue Glare) */}
          <g transform="translate(15, 20)">
            <rect width="90" height="140" rx="14" fill="white" stroke={warningRed} strokeWidth="4" />
            <rect x="8" y="8" width="74" height="110" rx="8" fill="#e3f2fd" />
            {/* Angry alert lines */}
            <path d="M25 45 L65 45 M25 65 L65 65 M25 85 L65 85" stroke={warningRed} strokeWidth="3" strokeLinecap="round" />
            <text x="45" y="132" fill={warningRed} className="text-[10px] font-bold" textAnchor="middle">✘ Cold Glare</text>
          </g>
          {/* Warm Amber Screen Side (Safe reading) */}
          <g transform="translate(135, 20)">
            <rect width="90" height="140" rx="14" fill="white" stroke={softGreen} strokeWidth="4" />
            <rect x="8" y="8" width="74" height="110" rx="8" fill="#fff3e0" />
            {/* Soft smiling face representing cozy reading */}
            <path d="M25 45 L65 45 M25 65 L65 65 M25 85 L65 85" stroke={softGreen} strokeWidth="3" strokeLinecap="round" />
            <text x="45" y="132" fill={softGreen} className="text-[10px] font-bold" textAnchor="middle">✔ Cozy Warm</text>
          </g>
        </svg>
      );

    // 2. BEDTIME MODE
    case "settings_wellbeing":
      return (
        <svg viewBox="0 0 200 200" className="w-48 h-48 mx-auto">
          <circle cx="100" cy="100" r="80" fill={softBg} />
          {/* Lotus design */}
          <path d="M100 50 C80 80, 100 130, 100 130 C100 130, 120 80, 100 50 Z" fill={mainLavender} />
          <path d="M100 70 C60 100, 100 130, 100 130 C100 130, 140 100, 100 70 Z" fill={lightPurple} opacity="0.8" />
          <path d="M100 85 C40 120, 100 130, 100 130 C100 130, 160 120, 100 85 Z" fill="#E5D9F2" opacity="0.9" />
          <circle cx="100" cy="115" r="10" fill="white" />
        </svg>
      );
    case "bedtime-mode":
    case "bedtime_select":
      return (
        <svg viewBox="0 0 200 200" className="w-48 h-48 mx-auto">
          <circle cx="100" cy="100" r="80" fill="#2d2a4a" />
          {/* Bed with blanket */}
          <rect x="40" y="110" width="120" height="40" rx="6" fill="#4a4775" />
          <rect x="50" y="95" width="30" height="15" rx="4" fill="white" />
          {/* Cozy Moon */}
          <path d="M110 40 C110 65, 130 85, 155 85 C140 95, 115 90, 100 75 C85 60, 90 45, 110 40 Z" fill="#ffd15c" className="animate-pulse" />
          <circle cx="55" cy="50" r="2" fill="white" />
          <circle cx="85" cy="35" r="3" fill="#ffeaa7" />
          <circle cx="145" cy="120" r="1.5" fill="white" />
        </svg>
      );
    case "bedtime_schedule":
      return (
        <svg viewBox="0 0 200 200" className="w-48 h-48 mx-auto">
          <circle cx="100" cy="100" r="80" fill={softBg} />
          <circle cx="100" cy="100" r="55" fill="white" stroke={mainLavender} strokeWidth="6" />
          {/* Clock hands pointing bedtime */}
          <line x1="100" y1="100" x2="100" y2="60" stroke={darkGray} strokeWidth="6" strokeLinecap="round" />
          <line x1="100" y1="100" x2="135" y2="100" stroke={mainLavender} strokeWidth="6" strokeLinecap="round" />
          {/* Stars */}
          <path d="M50 50 L53 58 L61 58 L55 63 L57 71 L50 66 L43 71 L45 63 L39 58 L47 58 Z" fill="#ffd15c" />
        </svg>
      );
    case "bedtime_grayscale":
      return (
        <svg viewBox="0 0 220 200" className="w-56 h-48 mx-auto">
          {/* Grayscale phone mockup transitions */}
          <g transform="translate(15, 20)">
            <rect width="80" height="130" rx="12" fill="white" stroke={lightPurple} strokeWidth="3" />
            <rect x="6" y="6" width="68" height="104" rx="8" fill={softBg} />
            {/* Colorful app blocks */}
            <rect x="15" y="18" width="50" height="15" rx="4" fill={mainLavender} />
            <circle cx="25" cy="50" r="6" fill="#FF6B6B" />
            <circle cx="40" cy="50" r="6" fill="#7DD87D" />
            <circle cx="55" cy="50" r="6" fill="#ffd15c" />
          </g>
          {/* Gray transition arrow */}
          <path d="M102 85 L118 85 M112 79 L118 85 L112 91" stroke={mainLavender} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          {/* Grayscale screen */}
          <g transform="translate(125, 20)">
            <rect width="80" height="130" rx="12" fill="white" stroke="#6F6F6F" strokeWidth="3" />
            <rect x="6" y="6" width="68" height="104" rx="8" fill="#e0e0e0" />
            {/* Grayscale app blocks */}
            <rect x="15" y="18" width="50" height="15" rx="4" fill="#a0a0a0" />
            <circle cx="25" cy="50" r="6" fill="#808080" />
            <circle cx="40" cy="50" r="6" fill="#909090" />
            <circle cx="55" cy="50" r="6" fill="#a0a0a0" />
          </g>
        </svg>
      );

    // 3. FOCUS MODE
    case "focus_swipe":
      return (
        <svg viewBox="0 0 200 200" className="w-48 h-48 mx-auto">
          <rect cx="20" cy="20" width="120" height="160" rx="16" fill="white" stroke={lightPurple} strokeWidth="6" transform="translate(40, 10)" />
          {/* Swipe gesture path */}
          <path d="M108 50 L108 115" stroke={mainLavender} strokeWidth="6" strokeLinecap="round" strokeDasharray="8 4" />
          <path d="M100 105 L108 117 L116 105" stroke={mainLavender} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="108" cy="45" r="12" fill={mainLavender} className="animate-bounce" />
          {/* Quick tiles */}
          <rect x="64" y="125" width="30" height="20" rx="4" fill={softBg} />
          <rect x="106" y="125" width="30" height="20" rx="4" fill={softBg} />
        </svg>
      );
    case "focus_choose_apps":
      return (
        <svg viewBox="0 0 200 200" className="w-48 h-48 mx-auto">
          <circle cx="100" cy="100" r="80" fill={softBg} />
          {/* App Icons nested under locks */}
          <g transform="translate(35, 45)">
            <rect width="40" height="40" rx="10" fill={mainLavender} />
            <path d="M15 15 H25 V25 H15 Z" fill="white" />
            <path d="M15 20 A5 5 0 0 1 25 20" fill="none" stroke="white" strokeWidth="2.5" />
          </g>
          <g transform="translate(125, 45)">
            <rect width="40" height="40" rx="10" fill={warningRed} />
            {/* Lock symbol */}
            <rect x="12" y="18" width="16" height="14" rx="3" fill="white" />
            <path d="M15 18 V12 A5 5 0 0 1 25 12 V18" fill="none" stroke="white" strokeWidth="2.5" />
          </g>
          {/* Big Center Lock */}
          <circle cx="100" cy="120" r="32" fill="white" stroke={mainLavender} strokeWidth="4" />
          <rect x="88" y="112" width="24" height="20" rx="4" fill={mainLavender} />
          <path d="M92 112 V102 A8 8 0 0 1 108 102 V112" fill="none" stroke={mainLavender} strokeWidth="3" />
        </svg>
      );
    case "focus_activate":
      return (
        <svg viewBox="0 0 200 200" className="w-48 h-48 mx-auto">
          <circle cx="100" cy="100" r="80" fill={softBg} />
          <circle cx="100" cy="100" r="60" fill="white" stroke={mainLavender} strokeWidth="8" />
          <path d="M100 40 A60 60 0 0 1 160 100" fill="none" stroke={softGreen} strokeWidth="12" strokeLinecap="round" />
          <text x="100" y="110" fill={darkGray} className="text-xl font-black" textAnchor="middle">
            25:00
          </text>
        </svg>
      );
    case "focus_benefit":
      return (
        <svg viewBox="0 0 200 200" className="w-48 h-48 mx-auto">
          <circle cx="100" cy="100" r="80" fill={softBg} />
          {/* Shield of peace */}
          <path d="M60 60 L100 40 L140 60 V110 C140 145, 100 165, 100 165 C100 165, 60 145, 60 110 Z" fill="white" stroke={mainLavender} strokeWidth="6" />
          <circle cx="100" cy="100" r="18" fill={softGreen} />
          <path d="M92 100 Q96 106, 108 92" fill="none" stroke="white" strokeWidth="5" strokeLinecap="round" />
        </svg>
      );

    // 4. REDUCE BRIGHTNESS
    case "brightness_slide_open":
      return (
        <svg viewBox="0 0 200 200" className="w-48 h-48 mx-auto">
          <circle cx="100" cy="100" r="80" fill={softBg} />
          <rect x="40" y="90" width="120" height="20" rx="10" fill="white" stroke={lightPurple} strokeWidth="3" />
          {/* Highlighted slider line */}
          <rect x="40" y="90" width="80" height="20" rx="10" fill={lightPurple} />
          <circle cx="120" cy="100" r="16" fill={mainLavender} className="animate-pulse" />
          {/* Sun emblem */}
          <circle cx="100" cy="50" r="12" fill={mainLavender} />
        </svg>
      );
    case "brightness_drag_left":
      return (
        <svg viewBox="0 0 200 200" className="w-48 h-48 mx-auto">
          <circle cx="100" cy="100" r="80" fill="#e8e5f7" />
          <rect x="40" y="90" width="120" height="20" rx="10" fill="white" stroke={lightPurple} strokeWidth="3" />
          {/* Slid completely to left (dimmed out) */}
          <rect x="40" y="90" width="25" height="20" rx="10" fill={mainLavender} />
          <circle cx="60" cy="100" r="16" fill={mainLavender} />
          {/* Left arrow signifying sliding down */}
          <path d="M130 100 L105 100 M115 90 L105 100 L115 110" stroke={mainLavender} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "brightness_extra_dim":
      return (
        <svg viewBox="0 0 200 200" className="w-48 h-48 mx-auto">
          {/* Deep night purple background */}
          <circle cx="100" cy="100" r="80" fill="#1b1a30" />
          {/* Dimmed phone glow */}
          <rect x="60" y="35" width="80" height="130" rx="14" fill="#2d2b4f" stroke="#3b3963" strokeWidth="4" />
          <circle cx="100" cy="100" r="24" fill="#ffeaa7" opacity="0.35" className="animate-pulse" />
          <path d="M102 85 C102 92, 108 98, 114 98 C108 102, 102 100, 96 94 C90 88, 92 82, 102 85 Z" fill="#ffd15c" />
        </svg>
      );

    // 5. EYE COMFORT MODE
    case "settings_display_comfort":
      return (
        <svg viewBox="0 0 200 200" className="w-48 h-48 mx-auto">
          <circle cx="100" cy="100" r="80" fill={softBg} />
          {/* Settings Menu Card */}
          <rect x="45" y="40" width="110" height="120" rx="16" fill="white" stroke={lightPurple} strokeWidth="4" />
          {/* Eye comfort box option */}
          <rect x="58" y="90" width="84" height="40" rx="8" fill="#FFFBE6" stroke="#f6cd61" strokeWidth="2" />
          <text x="100" y="115" fill="#f6cd61" className="text-[10px] font-bold" textAnchor="middle">Eye Comfort</text>
        </svg>
      );
    case "eye_comfort_select":
      return (
        <svg viewBox="0 0 200 200" className="w-48 h-48 mx-auto">
          <circle cx="100" cy="100" r="80" fill={softBg} />
          {/* Eye protected by Shield */}
          <path d="M60 70 L100 50 L140 70 V120 C140 152, 100 170, 100 170 C100 170, 60 152, 60 120 Z" fill="white" stroke={mainLavender} strokeWidth="6" />
          <path d="M78 105 Q100 80, 122 105 Q100 130, 78 105 Z" fill="none" stroke={mainLavender} strokeWidth="5" />
          <circle cx="100" cy="105" r="10" fill={mainLavender} />
        </svg>
      );
    case "eye_comfort_toggle":
      return (
        <svg viewBox="0 0 200 200" className="w-48 h-48 mx-auto">
          <circle cx="100" cy="100" r="80" fill={softBg} />
          <rect x="40" y="75" width="120" height="50" rx="25" fill={softGreen} />
          {/* Button right side */}
          <circle cx="130" cy="100" r="30" fill="white" className="shadow-lg" />
          <circle cx="130" cy="100" r="14" fill={softGreen} />
          <path d="M123 100 L128 105 L137 94" fill="none" stroke="white" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );
    case "eye_comfort_temp":
      return (
        <svg viewBox="0 0 200 200" className="w-48 h-48 mx-auto">
          <circle cx="100" cy="100" r="80" fill={softBg} />
          {/* Color Spectrum Slider */}
          <defs>
            <linearGradient id="warmGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#e0e0e0" />
              <stop offset="50%" stopColor="#ffe699" />
              <stop offset="100%" stopColor="#f4b084" />
            </linearGradient>
          </defs>
          <rect x="40" y="90" width="120" height="20" rx="10" fill="url(#warmGrad)" />
          {/* Slider drag point on absolute warmest */}
          <circle cx="140" cy="100" r="16" fill="white" stroke={mainLavender} strokeWidth="4" />
          <circle cx="140" cy="100" r="6" fill={mainLavender} />
        </svg>
      );

    // 6. DARK MODE
    case "display_settings_dark":
      return (
        <svg viewBox="0 0 200 200" className="w-48 h-48 mx-auto">
          <rect cx="20" cy="20" width="110" height="150" rx="16" fill="white" stroke={lightPurple} strokeWidth="4" transform="translate(45, 25)" />
          <rect x="60" y="45" width="80" height="110" rx="10" fill={softBg} />
          {/* Toggle buttons styled white vs dark */}
          <rect x="70" y="60" width="25" height="18" rx="4" fill="white" stroke={mainLavender} strokeWidth="2" />
          <rect x="105" y="60" width="25" height="18" rx="4" fill={mainLavender} />
        </svg>
      );
    case "dark_mode_select":
      return (
        <svg viewBox="0 0 200 200" className="w-48 h-48 mx-auto">
          <circle cx="100" cy="100" r="80" fill="#201f38" />
          {/* Stars */}
          <circle cx="60" cy="50" r="2" fill="white" />
          <circle cx="140" cy="40" r="2.5" fill="#ffd15c" />
          <circle cx="150" cy="120" r="1.5" fill="white" />
          {/* Splendid detailed Crescent Moon */}
          <path d="M90 60 C90 85, 110 105, 135 105 C120 115, 95 110, 80 95 C65 80, 70 65, 90 60 Z" fill="#ffd15c" className="animate-bounce" />
        </svg>
      );
    case "dark_mode_schedule":
      return (
        <svg viewBox="0 0 200 200" className="w-48 h-48 mx-auto">
          {/* Dual sky (Sun setting & Moon rising) */}
          <clipPath id="circleClip">
            <circle cx="100" cy="100" r="80" />
          </clipPath>
          <g clipPath="url(#circleClip)">
            <rect x="20" y="20" width="80" height="160" fill="#e0f2fe" />
            <rect x="100" y="20" width="80" height="160" fill="#1e1b4b" />
            {/* Sun left side */}
            <circle cx="90" cy="100" r="18" fill="#f59e0b" />
            {/* Moon right side */}
            <path d="M125 75 C125 90, 137 100, 150 100 C140 106, 125 104, 115 94 C105 84, 110 74, 125 75 Z" fill="#ffd15c" />
          </g>
          <circle cx="100" cy="100" r="80" fill="none" stroke={lightPurple} strokeWidth="6" />
        </svg>
      );

    // 7. REDUCE NOTIFICATIONS
    case "settings_notif":
      return (
        <svg viewBox="0 0 200 200" className="w-48 h-48 mx-auto">
          <circle cx="100" cy="100" r="80" fill={softBg} />
          {/* Notification item highlighted */}
          <rect x="40" y="45" width="120" height="110" rx="16" fill="white" stroke={lightPurple} strokeWidth="4" />
          <circle cx="100" cy="85" r="20" fill={mainLavender} className="animate-bounce" />
          {/* Bell Emblem */}
          <path d="M92 82 A8 8 0 0 1 108 82 V92 H92 Z" fill="white" />
          <rect x="90" y="93" width="20" height="4" rx="2" fill="white" />
        </svg>
      );
    case "notif_app_list":
      return (
        <svg viewBox="0 0 200 200" className="w-48 h-48 mx-auto">
          <circle cx="100" cy="100" r="80" fill={softBg} />
          <g transform="translate(30, 40)">
            {/* Row 1 App item */}
            <rect width="140" height="32" rx="8" fill="white" stroke={lightPurple} strokeWidth="1" />
            <circle cx="20" cy="16" r="10" fill={mainLavender} />
            <rect x="38" y="12" width="50" height="8" rx="2" fill={darkGray} />
            <circle cx="120" cy="16" r="6" fill={softGreen} />
          </g>
          <g transform="translate(30, 82)">
            {/* Row 2 App item */}
            <rect width="140" height="32" rx="8" fill="white" stroke={lightPurple} strokeWidth="1" />
            <circle cx="20" cy="16" r="10" fill="#FF8B8B" />
            <rect x="38" y="12" width="65" height="8" rx="2" fill={darkGray} />
            <circle cx="120" cy="16" r="6" fill={warningRed} />
          </g>
          <g transform="translate(30, 124)">
            {/* Row 3 App item */}
            <rect width="140" height="32" rx="8" fill="white" stroke={lightPurple} strokeWidth="1" />
            <circle cx="20" cy="16" r="10" fill="#ffd15c" />
            <rect x="38" y="12" width="40" height="8" rx="2" fill={darkGray} />
            <circle cx="120" cy="16" r="6" fill={warningRed} />
          </g>
        </svg>
      );
    case "notif_toggle_off":
      return (
        <svg viewBox="0 0 200 200" className="w-48 h-48 mx-auto">
          <circle cx="100" cy="100" r="80" fill={softBg} />
          {/* Toggle box slider switched off */}
          <rect x="40" y="75" width="120" height="50" rx="25" fill="#d1d1d6" />
          {/* Circle on Left side meaning deactivated */}
          <circle cx="70" cy="100" r="30" fill="white" className="shadow-md" />
          <circle cx="70" cy="100" r="10" fill="#8e8e93" />
        </svg>
      );
    case "notif_silent_peace":
      return (
        <svg viewBox="0 0 200 200" className="w-48 h-48 mx-auto">
          <circle cx="100" cy="100" r="80" fill={softBg} />
          {/* Silenced bell */}
          <path d="M85 75 A15 15 0 0 1 115 75 V110 H85 Z" fill="white" stroke={mainLavender} strokeWidth="6" />
          <path d="M80 110 H120" stroke={mainLavender} strokeWidth="8" strokeLinecap="round" />
          <circle cx="100" cy="120" r="8" fill={mainLavender} />
          {/* Mute Cross lines */}
          <line x1="60" y1="60" x2="140" y2="140" stroke={warningRed} strokeWidth="8" strokeLinecap="round" />
        </svg>
      );

    // 8. HEALTHY POSTURE
    case "posture_eye_level":
      return (
        <svg viewBox="0 0 200 200" className="w-48 h-48 mx-auto">
          <circle cx="100" cy="100" r="80" fill={softBg} />
          {/* Eye line alignment */}
          <path d="M50 140 H150" stroke={lightPurple} strokeWidth="4" strokeDasharray="6 4" />
          {/* Straight Neck Spine Figure green check */}
          <path d="M100 135 V150" stroke={softGreen} strokeWidth="12" strokeLinecap="round" />
          <circle cx="100" cy="105" r="24" fill={lightPurple} stroke={mainLavender} strokeWidth="4" />
          <rect x="85" y="100" width="30" height="10" rx="2" fill={darkGray} />
          {/* Eye Sight Dotted line */}
          <path d="M115 105 H155" stroke={softGreen} strokeWidth="4" strokeLinecap="round" strokeDasharray="4 4" />
          <text x="100" y="60" fill={softGreen} className="text-xs font-black animate-bounce" textAnchor="middle">
            GOOD POSTURE!
          </text>
        </svg>
      );
    case "posture_tuck_elbows":
      return (
        <svg viewBox="0 0 200 200" className="w-48 h-48 mx-auto">
          <circle cx="100" cy="100" r="80" fill={softBg} />
          {/* Human outline with arms tucked */}
          <path d="M70 160 C70 120, 85 100, 100 100 C115 100, 130 120, 130 160" fill="none" stroke={mainLavender} strokeWidth="8" />
          <circle cx="100" cy="70" r="22" fill={mainLavender} stroke="white" strokeWidth="3" />
          {/* Elbow indicators showing inner rotation */}
          <path d="M74 135 Q90 125, 100 135" stroke={softGreen} strokeWidth="6" strokeLinecap="round" />
          <path d="M126 135 Q110 125, 100 135" stroke={softGreen} strokeWidth="6" strokeLinecap="round" />
        </svg>
      );
    case "posture_unbend_neck":
      return (
        <svg viewBox="0 0 200 200" className="w-48 h-48 mx-auto">
          <circle cx="100" cy="100" r="80" fill={softBg} />
          {/* Spine Vertebrae outline straight */}
          <path d="M100 60 V150" stroke="#f6cd61" strokeWidth="14" strokeLinecap="round" strokeDasharray="0 20" />
          <path d="M85 70 H115 M85 95 H115 M85 120 H115 M85 145 H115" stroke={mainLavender} strokeWidth="6" strokeLinecap="round" />
          <text x="100" y="44" fill={darkGray} className="text-[10px] font-black" textAnchor="middle">VERTEBRAE ALIGNED</text>
        </svg>
      );
    case "posture_contrast":
      return (
        <svg viewBox="0 0 240 200" className="w-56 h-48 mx-auto">
          {/* Bad Posture Side (bent) */}
          <g transform="translate(15, 20)">
            <rect width="95" height="140" rx="14" fill="#fff5f5" stroke={warningRed} strokeWidth="2" />
            {/* Slouched stick person */}
            <path d="M40 140 C40 110, 48 95, 32 80" fill="none" stroke={warningRed} strokeWidth="4" />
            <circle cx="32" cy="65" r="12" fill={warningRed} />
            <text x="47" y="125" fill={warningRed} className="text-[10px] font-black" textAnchor="middle">✘ Slouched 60°</text>
          </g>
          {/* Safe align posture Side */}
          <g transform="translate(130, 20)">
            <rect width="95" height="140" rx="14" fill="#f5fff5" stroke={softGreen} strokeWidth="2" />
            {/* Straight stick person */}
            <path d="M47 140 C47 105, 47 95, 47 80" fill="none" stroke={softGreen} strokeWidth="4" />
            <circle cx="47" cy="62" r="12" fill={softGreen} />
            <text x="47" y="125" fill={softGreen} className="text-[10px] font-black" textAnchor="middle">✔ Straight 0°</text>
          </g>
        </svg>
      );

    // 9. 20-20-20 RULE
    case "rule_screen_work":
      return (
        <svg viewBox="0 0 200 200" className="w-48 h-48 mx-auto">
          <circle cx="100" cy="100" r="80" fill={softBg} />
          {/* Ocular irritation glow */}
          <circle cx="100" cy="100" r="35" fill={warningRed} opacity="0.15" />
          <path d="M60 100 Q100 70, 140 100 Q100 130, 60 100 Z" fill="none" stroke={warningRed} strokeWidth="5" />
          <circle cx="100" cy="100" r="16" fill={darkGray} />
          <circle cx="100" cy="100" r="6" fill={warningRed} />
          {/* Tension lines */}
          <path d="M40 70 L55 82 M160 70 L145 82" stroke={warningRed} strokeWidth="4" strokeLinecap="round" />
        </svg>
      );
    case "rule_timer_alert":
      return (
        <svg viewBox="0 0 200 200" className="w-48 h-48 mx-auto">
          <circle cx="100" cy="100" r="80" fill={softBg} />
          <rect x="50" y="50" width="100" height="100" rx="50" fill="white" stroke={mainLavender} strokeWidth="6" />
          <path d="M100 50 L100 100 L135 100" fill="none" stroke="red" strokeWidth="5" />
          <text x="100" y="174" fill={warningRed} className="text-xs font-black animate-bounce" textAnchor="middle">
            RING! 20 MIN PAUSE
          </text>
        </svg>
      );
    case "rule_look_distance":
      return (
        <svg viewBox="0 0 200 200" className="w-48 h-48 mx-auto">
          <circle cx="100" cy="100" r="80" fill={softBg} />
          {/* Window showing scenic distant spruce tree */}
          <rect x="60" y="45" width="80" height="90" rx="8" fill="white" stroke={lightPurple} strokeWidth="4" />
          <path d="M100 45 V135 M60 90 H140" stroke={lightPurple} strokeWidth="2" />
          {/* Pine Tree */}
          <path d="M100 60 L80 100 H120 Z M100 80 L85 115 H115 Z" fill={softGreen} />
          <rect x="96" y="115" width="8" height="15" fill="#a0522d" />
        </svg>
      );
    case "rule_success":
      return (
        <svg viewBox="0 0 200 200" className="w-48 h-48 mx-auto">
          <circle cx="100" cy="100" r="80" fill={softBg} />
          {/* Sparkling eyes of healthy safety check */}
          <path d="M50 100 Q75 80, 100 100 Q125 80, 150 100" fill="none" stroke={softGreen} strokeWidth="6" strokeLinecap="round" />
          {/* Sparkles */}
          <path d="M45 70 L50 60 L55 70 L65 75 L55 80 L50 90 L45 80 L35 75 Z" fill="#ffd15c" />
          <path d="M145 70 L150 60 L155 70 L165 75 L155 80 L150 90 L145 80 L135 75 Z" fill="#ffd15c" />
          <text x="100" y="145" fill={softGreen} className="text-xs font-extrabold" textAnchor="middle">OCULAR TENSION DECREASED</text>
        </svg>
      );

    // 10. NIGHT PHONE USAGE
    case "night_bed_table":
      return (
        <svg viewBox="0 0 200 200" className="w-48 h-48 mx-auto">
          <circle cx="100" cy="100" r="80" fill="#201c38" />
          {/* Desk study wood table far */}
          <rect x="30" y="130" width="140" height="35" rx="6" fill="#a0522d" />
          {/* Phone charging standing vertically away on stand */}
          <rect x="85" y="70" width="30" height="55" rx="4" fill="white" stroke={lightPurple} strokeWidth="2" />
          <rect x="91" y="76" width="18" height="40" rx="2" fill="#504a75" />
          {/* Electric safety loop */}
          <path d="M100 125 Q115 130, 120 140" fill="none" stroke={softGreen} strokeWidth="3" />
        </svg>
      );
    case "night_blanket_scroll":
      return (
        <svg viewBox="0 0 200 200" className="w-48 h-48 mx-auto">
          <circle cx="100" cy="100" r="80" fill="#1b172a" />
          {/* Figure hiding in dark under sheets scrolling */}
          <path d="M40 140 C40 90, 160 90, 160 140" fill="none" stroke={warningRed} strokeWidth="6" strokeDasharray="8 4" />
          {/* Giant crossed red circle */}
          <circle cx="100" cy="100" r="50" fill="none" stroke={warningRed} strokeWidth="8" />
          <line x1="65" y1="65" x2="135" y2="135" stroke={warningRed} strokeWidth="8" />
        </svg>
      );
    case "night_peaceful_sleep":
      return (
        <svg viewBox="0 0 200 200" className="w-48 h-48 mx-auto">
          <circle cx="100" cy="100" r="80" fill="#1c1936" />
          {/* Sleeping stick figure */}
          <path d="M50 120 Q100 100, 150 120" fill="none" stroke="white" strokeWidth="5" strokeLinecap="round" />
          {/* Zzz indicators */}
          <text x="140" y="60" fill={lightPurple} className="text-lg font-bold animate-bounce">Z</text>
          <text x="155" y="75" fill={lightPurple} className="text-xs font-bold animate-pulse">z</text>
          <text x="165" y="90" fill={lightPurple} className="text-[9px] font-bold">z</text>
          {/* Peaceful face outline */}
          <path d="M85 100 Q100 115, 115 100" fill="none" stroke="white" strokeWidth="4" />
        </svg>
      );

    // 11. SAFE CHARGING HABITS
    case "charging_surface":
      return (
        <svg viewBox="0 0 240 200" className="w-56 h-48 mx-auto">
          {/* Fire risk bad habit (bed sheets) */}
          <g transform="translate(10, 20)">
            <rect width="100" height="140" rx="14" fill="#ffeeee" stroke={warningRed} strokeWidth="2" />
            <rect x="25" y="30" width="50" height="85" rx="8" fill="white" stroke={warningRed} strokeWidth="3" />
            {/* Fire flame */}
            <path d="M50 90 C35 70, 50 45, 50 45 C50 45, 65 70, 50 90 Z" fill="#ff7675" className="animate-bounce" />
            <text x="50" y="128" fill={warningRed} className="text-[9px] font-black" textAnchor="middle">✘ Pillows/Sheets</text>
          </g>
          {/* Safe wood study flat desk surface */}
          <g transform="translate(130, 20)">
            <rect width="100" height="140" rx="14" fill="#eeffee" stroke={softGreen} strokeWidth="2" />
            <rect x="25" y="30" width="50" height="85" rx="8" fill="white" stroke={softGreen} strokeWidth="3" />
            {/* Safe flat table line */}
            <line x1="15" y1="95" x2="85" y2="95" stroke="#a0522d" strokeWidth="6" />
            <text x="50" y="128" fill={softGreen} className="text-[9px] font-black" textAnchor="middle">✔ Hard Table</text>
          </g>
        </svg>
      );
    case "charging_certified":
      return (
        <svg viewBox="0 0 200 200" className="w-48 h-48 mx-auto">
          <circle cx="100" cy="100" r="80" fill={softBg} />
          {/* Verified plug connector */}
          <rect x="75" y="60" width="50" height="60" rx="8" fill="white" stroke={mainLavender} strokeWidth="5" />
          <line x1="90" y1="40" x2="90" y2="60" stroke={mainLavender} strokeWidth="6" strokeLinecap="round" />
          <line x1="110" y1="40" x2="110" y2="60" stroke={mainLavender} strokeWidth="6" strokeLinecap="round" />
          {/* Safety badge gold */}
          <circle cx="100" cy="130" r="22" fill="#ffeaa7" stroke="#ffd15c" strokeWidth="4" />
          <path d="M92 130 L97 135 L108 122" fill="none" stroke="#e67e22" strokeWidth="4" />
        </svg>
      );
    case "charging_unplug":
      return (
        <svg viewBox="0 0 200 200" className="w-48 h-48 mx-auto">
          <circle cx="100" cy="100" r="80" fill={softBg} />
          {/* 100% full battery */}
          <rect x="60" y="80" width="80" height="40" rx="6" fill="white" stroke={softGreen} strokeWidth="5" />
          <rect x="65" y="85" width="70" height="30" rx="3" fill={softGreen} />
          {/* Plug separated floating freely */}
          <g transform="translate(150, 85)">
            <rect width="25" height="30" fill="gray" rx="3" />
            <line x1="5" y1="30" x2="5" y2="40" stroke="gray" strokeWidth="3" />
          </g>
          <text x="100" y="60" fill={darkGray} className="text-xs font-black" textAnchor="middle">100% FULL: UNPLUGGED ✓</text>
        </svg>
      );

    // 12. MINDFUL SCROLLING
    case "scroll_loop":
      return (
        <svg viewBox="0 0 200 200" className="w-48 h-48 mx-auto">
          <circle cx="100" cy="100" r="80" fill={softBg} />
          {/* Circular loop arrows showing scrolling loop */}
          <circle cx="100" cy="100" r="48" fill="none" stroke={warningRed} strokeWidth="8" strokeDasharray="120 40" />
          <path d="M148 100 L138 112 M148 100 L158 112" stroke={warningRed} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
          {/* Phone locked inside loop */}
          <rect x="85" y="70" width="30" height="60" rx="6" fill="white" stroke={warningRed} strokeWidth="3" />
        </svg>
      );
    case "scroll_realize":
      return (
        <svg viewBox="0 0 200 200" className="w-48 h-48 mx-auto">
          <circle cx="100" cy="100" r="80" fill={softBg} />
          {/* Lightbulb glowing bright above head */}
          <circle cx="100" cy="65" r="22" fill="#fff9e6" stroke="#f6cd61" strokeWidth="4" />
          <path d="M88 84 H112 M92 90 H108" stroke="#f6cd61" strokeWidth="4" />
          {/* Sleepy eyes opening awake */}
          <path d="M70 125 A12 12 0 0 1 130 125" fill="none" stroke={mainLavender} strokeWidth="5" />
          <text x="100" y="165" fill={mainLavender} className="text-xs font-black animate-pulse" textAnchor="middle">
            AWARENESS TRIGGERED!
          </text>
        </svg>
      );
    case "scroll_close":
      return (
        <svg viewBox="0 0 200 200" className="w-48 h-48 mx-auto">
          <circle cx="100" cy="100" r="80" fill={softBg} />
          {/* Power off symbol / Large X button closing down loop */}
          <circle cx="100" cy="100" r="45" fill="white" stroke={warningRed} strokeWidth="6" />
          <path d="M80 80 L120 120 M120 80 L80 120" stroke={warningRed} strokeWidth="8" strokeLinecap="round" />
          <text x="100" y="168" fill={darkGray} className="text-xs font-black" textAnchor="middle">CLOSED REC FEED</text>
        </svg>
      );
    case "scroll_walk":
      return (
        <svg viewBox="0 0 200 200" className="w-48 h-48 mx-auto">
          <circle cx="100" cy="100" r="80" fill="#e2fbeb" />
          {/* Happy path with plants */}
          <path d="M40 180 Q80 120, 100 60 T140 20" fill="none" stroke="#81c784" strokeWidth="22" strokeLinecap="round" />
          {/* Lavender plants */}
          <path d="M42 120 C42 120, 30 100, 42 80 C54 100, 42 120, 42 120 Z" fill={mainLavender} />
          <path d="M152 140 C152 140, 140 120, 152 100 C164 120, 152 140, 152 140 Z" fill={mainLavender} />
          <text x="100" y="150" fill="#2e7d32" className="text-xs font-black" textAnchor="middle">OUTDOOR HARMONY ✓</text>
        </svg>
      );

    default:
      return (
        <svg viewBox="0 0 200 200" className="w-48 h-48 mx-auto">
          <circle cx="100" cy="100" r="80" fill={softBg} />
          <BookOpen size={44} className="text-[#A294F9] mx-auto mt-16" />
        </svg>
      );
  }
}

interface VisualTutorialProps {
  lesson: LearnLesson;
  onBack: () => void;
  onComplete: (badgeName: string) => void;
}

export default function VisualTutorial({ lesson, onBack, onComplete }: VisualTutorialProps) {
  const [stepIndex, setStepIndex] = useState(0);
  const [submittingQuiz, setSubmittingQuiz] = useState(false);
  const [quizSelectedOption, setQuizSelectedOption] = useState<number | null>(null);
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [quizAnswerCorrect, setQuizAnswerCorrect] = useState(false);
  const [showBadgeScreen, setShowBadgeScreen] = useState(false);

  const steps = lesson.steps || [];
  const totalStepsCount = steps.length;

  const handleNext = () => {
    if (stepIndex < totalStepsCount - 1) {
      setStepIndex(prev => prev + 1);
    } else {
      // Transition to quiz at end
      setSubmittingQuiz(true);
    }
  };

  const handlePrev = () => {
    if (stepIndex > 0) {
      setStepIndex(prev => prev - 1);
    }
  };

  const handleQuizOptionSelect = (index: number) => {
    if (quizSubmitted) return;
    setQuizSelectedOption(index);
  };

  const handleVerifyAnswer = () => {
    if (quizSelectedOption === null) return;
    const isCorrect = quizSelectedOption === lesson.quiz.correctAnswerIndex;
    setQuizAnswerCorrect(isCorrect);
    setQuizSubmitted(true);
  };

  const handleNextAfterQuiz = () => {
    if (quizAnswerCorrect) {
      setShowBadgeScreen(true);
    } else {
      // Allow retry
      setQuizSubmitted(false);
      setQuizSelectedOption(null);
    }
  };

  const handleClaimBadge = () => {
    onComplete(lesson.completionBadge);
  };

  return (
    <div className="flex-1 bg-[#F5EFFF] flex flex-col justify-between p-5 md:p-8 text-left h-full overflow-y-auto">
      
      {/* 1. Header Area */}
      <div className="flex items-center justify-between border-b border-[#CDC1FF]/40 pb-3">
        <button
          onClick={onBack}
          className="text-[#6F6F6F] flex items-center gap-1.5 text-xs font-bold cursor-pointer hover:text-[#2B2B2B] transition"
        >
          <ChevronLeft size={16} /> Catalog
        </button>
        <div className="flex items-center gap-1.5 bg-[#E5D9F2]/50 px-3 py-1 rounded-full">
          <BookOpen size={12} className="text-[#A294F9]" />
          <span className="text-[9px] font-black uppercase text-[#A294F9] tracking-wider">
            {lesson.completionBadge} FRAMEWORK
          </span>
        </div>
      </div>

      {/* 2. Visual Content Box */}
      {!submittingQuiz && !showBadgeScreen && (
        <div className="flex-1 flex flex-col justify-start md:justify-center py-3 md:py-6 space-y-4 md:space-y-6">
          
          {/* Step indicator progress bars */}
          <div className="space-y-1.5">
            <div className="flex justify-between items-center text-[10px] font-extrabold text-[#A294F9]">
              <span>STEP {stepIndex + 1} OF {totalStepsCount}</span>
              <span>{Math.round(((stepIndex + 1) / totalStepsCount) * 100)}% COMPLETE</span>
            </div>
            <div className="w-full h-2 bg-[#E5D9F2] rounded-full overflow-hidden flex gap-1">
              {Array.from({ length: totalStepsCount }).map((_, idx) => (
                <div
                  key={idx}
                  className={`flex-1 h-full rounded-full transition-all duration-300 ${
                    idx <= stepIndex ? "bg-[#A294F9]" : "bg-white/40"
                  }`}
                />
              ))}
            </div>
          </div>

          <div className="bg-white/80 backdrop-blur-md rounded-[32px] p-6 border-2 border-[#CDC1FF]/30 shadow-sm flex flex-col items-center justify-between min-h-[340px] space-y-4">
            {/* Dynamic Step Header */}
            <h3 className="text-sm font-black text-[#2B2B2B] text-center w-full border-b border-[#CDC1FF]/20 pb-2">
              {steps[stepIndex]?.title || lesson.title}
            </h3>

            {/* Custom dynamically colored illustration matching SAAHA */}
            <div className="py-2 flex items-center justify-center w-full">
              <StepIllustration visualId={steps[stepIndex]?.visualId || "default"} />
            </div>

            {/* Step Explanation */}
            <p className="text-xs text-center text-[#2B2B2B] font-bold leading-relaxed px-2">
              {steps[stepIndex]?.description || lesson.shortExplanation}
            </p>
          </div>

          {/* Action Navigation Bar */}
          <div className="flex items-center gap-3 pt-2">
            <button
              onClick={handlePrev}
              disabled={stepIndex === 0}
              className="px-5 py-3.5 bg-white border border-[#CDC1FF]/55 text-[#2B2B2B] disabled:opacity-30 rounded-2xl text-xs font-bold transition flex items-center justify-center gap-1 active:scale-95"
            >
              <ChevronLeft size={16} />
              <span>Back</span>
            </button>
            <button
              onClick={handleNext}
              className="flex-1 py-3.5 bg-[#A294F9] text-white rounded-2xl text-xs font-black shadow-md hover:bg-[#8e7ef3] transition flex items-center justify-center gap-1.5 active:scale-95 cursor-pointer"
            >
              <span>{stepIndex === totalStepsCount - 1 ? "Start Mini Quiz ✍" : "Next Step"}</span>
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      )}

      {/* 3. Interactive Quiz Screen */}
      {submittingQuiz && !showBadgeScreen && (
        <div className="flex-1 flex flex-col justify-start md:justify-center py-3 md:py-6 space-y-4 md:space-y-6">
          <div className="space-y-1 text-center">
            <span className="text-[9px] font-black uppercase text-[#A294F9] bg-[#E5D9F2] px-3.5 py-1 tracking-widest rounded-full">
              INTERACTIVE MINI QUIZ
            </span>
            <h2 className="text-lg font-black text-[#2B2B2B] mt-3">Test Your Settings Knowledge</h2>
            <p className="text-[10px] text-[#6F6F6F]">Quickly demonstrate what you have mastered correctly!</p>
          </div>

          <div className="bg-white/90 backdrop-blur-md rounded-[32px] p-5 md:p-6 border-2 border-[#CDC1FF]/30 shadow-sm space-y-4 text-left">
            <div className="flex items-center gap-1.5 text-xs font-black text-[#A294F9] uppercase tracking-wider">
              <HelpCircle size={15} />
              <span>Diagnostic Question</span>
            </div>

            <h3 className="text-xs font-extrabold text-[#2B2B2B] leading-relaxed">
              {lesson.quiz.question}
            </h3>

            <div className="space-y-2 pt-1">
              {lesson.quiz.options.map((option, i) => {
                let optionStyle = "bg-[#F5EFFF]/40 border-[#CDC1FF]/20 text-[#2B2B2B] hover:border-[#A294F9]/40";
                
                if (quizSubmitted) {
                  if (i === lesson.quiz.correctAnswerIndex) {
                    optionStyle = "bg-[#7DD87D]/12 border-[#7DD87D] text-[#2B2B2B] font-bold";
                  } else if (i === quizSelectedOption) {
                    optionStyle = "bg-[#FF6B6B]/12 border-[#FF6B6B] text-[#FF6B6B]";
                  }
                } else {
                  if (i === quizSelectedOption) {
                    optionStyle = "bg-[#CDC1FF]/70 border-[#A294F9] text-[#2B2B2B] font-black ring-2 ring-[#A294F9]/20";
                  }
                }

                return (
                  <button
                    key={i}
                    disabled={quizSubmitted}
                    onClick={() => handleQuizOptionSelect(i)}
                    className={`w-full py-3 px-4 rounded-xl border text-left text-xs font-medium transition-all duration-200 flex items-start gap-2.5 ${optionStyle}`}
                  >
                    <span className="w-5 h-5 rounded-full bg-white/60 flex items-center justify-center font-black text-[10px] text-[#A294F9] border border-[#CDC1FF]/30 shrink-0">
                      {String.fromCharCode(65 + i)}
                    </span>
                    <span className="leading-relaxed">{option}</span>
                  </button>
                );
              })}
            </div>

            {/* Feedback alert panel */}
            {quizSubmitted && (
              <div className={`p-4 rounded-2xl flex gap-3 text-xs leading-relaxed transition ${
                quizAnswerCorrect ? "bg-[#7DD87D]/10 text-neutral-800 border border-[#7DD87D]/40" : "bg-[#FF6B6B]/10 text-neutral-800 border border-[#FF6B6B]/40"
              }`}>
                <div className="shrink-0 mt-0.5">
                  {quizAnswerCorrect ? (
                    <CheckCircle2 size={18} className="text-[#7DD87D]" />
                  ) : (
                    <XCircle size={18} className="text-[#FF6B6B]" />
                  )}
                </div>
                <div>
                  <span className={`font-black uppercase block tracking-wider ${quizAnswerCorrect ? "text-[#7DD87D]" : "text-[#FF6B6B]"}`}>
                    {quizAnswerCorrect ? "Brilliant job! Standard correct ✓" : "Let's review again!"}
                  </span>
                  <p className="mt-1 italic text-[11px]">"{lesson.quiz.explanation}"</p>
                </div>
              </div>
            )}
          </div>

          {/* Quiz Action Buttons */}
          <div className="pt-2">
            {!quizSubmitted ? (
              <button
                onClick={handleVerifyAnswer}
                disabled={quizSelectedOption === null}
                className="w-full py-4 bg-[#A294F9] disabled:opacity-40 text-white font-black text-xs rounded-2xl shadow-md hover:bg-[#8e7ef3] transition active:scale-95"
              >
                Verify Quiz Answer
              </button>
            ) : (
              <button
                onClick={handleNextAfterQuiz}
                className={`w-full py-4 text-white font-black text-xs rounded-2xl shadow-md transition active:scale-95 ${
                  quizAnswerCorrect ? "bg-[#7DD87D] hover:bg-[#6ec26e]" : "bg-[#FF6B6B] hover:bg-[#e05b5b]"
                }`}
              >
                {quizAnswerCorrect ? "Unlock Celebration Badge 🏆" : "Try Quiz Again"}
              </button>
            )}
          </div>
        </div>
      )}

      {/* 4. Celebrate Badge Screen */}
      {showBadgeScreen && (
        <div className="flex-1 flex flex-col justify-start md:justify-center items-center py-3 md:py-6 space-y-4 md:space-y-8 animate-fade-in">
          
          <div className="text-center space-y-1.5">
            <span className="text-[10px] font-black uppercase text-[#A294F9] bg-[#E5D9F2] px-4 py-1.5 tracking-widest rounded-full animate-bounce inline-block">
              CHAMPION AWARD UNLOCKED 🎉
            </span>
            <h2 className="text-2xl font-black text-[#2B2B2B] pt-2">Congratulations!</h2>
            <p className="text-xs text-[#6F6F6F] max-w-xs mx-auto">
              You successfully read the setting cards, and passed the interactive wellbeing quiz!
            </p>
          </div>

          <div className="bg-white/95 backdrop-blur-md rounded-[36px] w-full max-w-[320px] p-6 border-2 border-[#A294F9]/40 shadow-xl relative overflow-hidden flex flex-col items-center space-y-4">
            
            {/* Soft decorative background circles */}
            <div className="absolute -top-10 -right-10 w-28 h-28 bg-[#A294F9]/10 rounded-full blur-xl" />
            <div className="absolute -bottom-10 -left-10 w-28 h-28 bg-[#7DD87D]/10 rounded-full blur-xl" />

            {/* Glowing Badge Emblem container */}
            <div className="w-24 h-24 rounded-full bg-gradient-to-r from-[#A294F9] to-[#CDC1FF] p-2 shadow-lg flex items-center justify-center relative animate-pulse">
              <div className="w-full h-full bg-white rounded-full flex items-center justify-center text-[#A294F9]">
                <Award size={48} className="text-[#A294F9] animate-bounce" />
              </div>
              <Sparkles size={20} className="text-yellow-400 absolute -top-1 -right-1 animate-ping" />
            </div>

            <div className="text-center space-y-1">
              <h3 className="text-sm font-black text-[#2B2B2B]">{lesson.completionBadge}</h3>
              <span className="text-[9px] font-black uppercase tracking-wider text-[#A294F9] bg-[#F5EFFF] px-3 py-0.5 rounded-full">
                Wellbeing Badge
              </span>
            </div>

            <p className="text-[11px] text-center text-[#6F6F6F] italic leading-relaxed pt-1.5 border-t border-[#CDC1FF]/20 px-2">
              "Honored across SAAHA framework records for mastering {lesson.title} physical settings."
            </p>
          </div>

          {/* Mark as completed claims badge button */}
          <button
            onClick={handleClaimBadge}
            className="w-full max-w-[300px] py-4 bg-[#7DD87D] text-white font-black text-xs rounded-2xl shadow-lg hover:bg-[#6ec26e] transition active:scale-95 flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>Claim Badge & Mark Complete</span>
            <CheckCircle2 size={16} />
          </button>
        </div>
      )}

    </div>
  );
}

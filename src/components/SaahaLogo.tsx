import React from "react";

interface SaahaLogoProps {
  className?: string;
  size?: number | string;
  onDark?: boolean;
}

export default function SaahaLogo({ className = "", size = "100%", onDark = false }: SaahaLogoProps) {
  // Use the size for both width and height if it is a number
  const dimension = typeof size === "number" ? `${size}px` : size;

  return (
    <svg
      width={dimension}
      height={dimension}
      viewBox="0 0 512 512"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`${className} transition-transform duration-300 hover:scale-105`}
    >
      <defs>
        {/* Soft elegant lavender gradient matching the app visual style */}
        <linearGradient id="circleGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#A294F9" />
          <stop offset="100%" stopColor="#CDC1FF" />
        </linearGradient>

        <linearGradient id="lotusGrad" x1="0%" y1="100%" x2="0%" y2="0%">
          <stop offset="0%" stopColor="#8d7df5" />
          <stop offset="50%" stopColor="#A294F9" />
          <stop offset="100%" stopColor="#E5D9F2" />
        </linearGradient>

        <linearGradient id="deviceGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#CDC1FF" />
          <stop offset="100%" stopColor="#A294F9" />
        </linearGradient>

        <linearGradient id="personGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#A294F9" />
          <stop offset="100%" stopColor="#CDC1FF" />
        </linearGradient>
        
        <linearGradient id="leafGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#8A77F7" />
          <stop offset="100%" stopColor="#A294F9" />
        </linearGradient>

        <filter id="glow" x="-10%" y="-10%" width="120%" height="120%">
          <feGaussianBlur stdDeviation="6" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
      </defs>

      {/* Floating Sparkles & Mood Dots */}
      <circle cx="150" cy="180" r="10" fill="#CDC1FF" fillOpacity="0.75" />
      <circle cx="130" cy="225" r="5" fill="#A294F9" fillOpacity="0.6" />
      <circle cx="120" cy="280" r="4" fill="#CDC1FF" fillOpacity="0.5" />
      <circle cx="140" cy="340" r="3" fill="#A294F9" fillOpacity="0.4" />
      
      <circle cx="362" cy="180" r="10" fill="#CDC1FF" fillOpacity="0.75" />
      <circle cx="382" cy="225" r="5" fill="#A294F9" fillOpacity="0.6" />
      <circle cx="392" cy="280" r="4" fill="#CDC1FF" fillOpacity="0.5" />
      <circle cx="372" cy="340" r="3" fill="#A294F9" fillOpacity="0.4" />

      {/* High-fidelity top/background celestial/aura dots */}
      <circle cx="218" cy="100" r="4" fill="#A294F9" fillOpacity="0.7" />
      <circle cx="245" cy="132" r="8" fill="#CDC1FF" fillOpacity="0.9" />
      <circle cx="295" cy="122" r="12" fill="#A294F9" fillOpacity="0.6" />
      <circle cx="292" cy="160" r="6" fill="#CDC1FF" fillOpacity="0.8" />
      <circle cx="268" cy="184" r="5" fill="#8d7df5" fillOpacity="0.8" />
      <circle cx="310" cy="85" r="3" fill="#A294F9" fillOpacity="0.5" />

      {/* Symmetric Outer Circle Trim */}
      <path
        d="M 120,380 C 65,300 75,170 150,110 C 210,62 302,62 362,110 C 437,170 447,300 392,380"
        stroke="url(#circleGrad)"
        strokeWidth="10"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M 110,360 C 50,280 60,150 140,90"
        stroke="url(#circleGrad)"
        strokeWidth="4"
        strokeLinecap="round"
        strokeDasharray="4 8"
        fill="none"
      />
      <path
        d="M 402,360 C 462,280 452,150 372,90"
        stroke="url(#circleGrad)"
        strokeWidth="4"
        strokeLinecap="round"
        strokeDasharray="4 8"
        fill="none"
      />

      {/* Central Smartphone Outline */}
      <rect
        x="186"
        y="100"
        width="140"
        height="205"
        rx="22"
        stroke="url(#deviceGrad)"
        strokeWidth="10"
        strokeLinecap="round"
        fill="none"
      />
      {/* Device speaker/notch bar */}
      <rect x="236" y="88" width="40" height="6" rx="3" fill="url(#deviceGrad)" />

      {/* Meditating Persona */}
      {/* Figure Head */}
      <circle cx="256" cy="180" r="22" fill="url(#personGrad)" />
      
      {/* Figure Torso and Arms */}
      <path
        d="M 256,206 C 240,212 216,216 216,242 C 216,270 240,282 256,282 C 272,282 296,270 296,242 C 296,216 272,212 256,206 Z"
        fill="url(#personGrad)"
      />
      
      {/* Figure Mudra Arms */}
      <path
        d="M 226,236 C 206,242 196,260 196,280 C 196,306 226,306 242,306 C 248,306 250,300 250,292 C 250,280 236,256 226,236 Z"
        fill="url(#circleGrad)"
        fillOpacity="0.9"
      />
      <path
        d="M 286,236 C 306,242 316,260 316,280 C 316,306 286,306 270,306 C 264,306 262,300 262,292 C 262,280 276,256 286,236 Z"
        fill="url(#circleGrad)"
        fillOpacity="0.9"
      />

      {/* Styled Lotus Flower at the base */}
      {/* Back petals */}
      <path
        d="M 256,260 C 180,280 140,340 140,360 C 180,360 216,350 256,368 C 296,350 332,360 372,360 C 372,340 332,280 256,260 Z"
        fill="url(#lotusGrad)"
        opacity="0.8"
      />
      
      {/* Left and Right Main Lotus Petals */}
      <path
        d="M 256,368 C 220,340 160,335 120,350 C 110,365 140,380 180,388 C 215,392 245,378 256,368 Z"
        fill="url(#lotusGrad)"
      />
      <path
        d="M 256,368 C 292,340 352,335 392,350 C 402,365 372,380 332,388 C 297,392 267,378 256,368 Z"
        fill="url(#lotusGrad)"
      />

      {/* Front Center Lotus Petals */}
      <path
        d="M 256,330 C 230,350 200,380 256,412 C 312,380 282,350 256,330 Z"
        fill="url(#deviceGrad)"
      />
      <path
        d="M 256,310 C 210,340 180,390 256,428 C 332,390 302,340 256,310 Z"
        fill="url(#lotusGrad)"
        opacity="0.95"
      />

      {/* Elegant flanking base leaves/swooshes */}
      <path
        d="M 160,394 C 100,394 60,406 60,406 C 90,422 135,422 170,410 C 200,400 230,412 256,426 C 220,410 190,394 160,394 Z"
        fill="url(#leafGrad)"
      />
      <path
        d="M 352,394 C 412,394 452,406 452,406 C 422,422 377,422 342,410 C 312,400 282,412 256,426 C 292,410 322,394 352,394 Z"
        fill="url(#leafGrad)"
      />

      {/* Outer framing bottom crescent lines */}
      <path
        d="M 110,400 C 160,442 210,446 256,446 C 302,446 352,442 402,400 C 362,426 312,434 256,434 C 200,434 150,426 110,400 Z"
        fill="url(#leafGrad)"
      />
    </svg>
  );
}

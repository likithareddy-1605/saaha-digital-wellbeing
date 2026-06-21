import React from "react";

interface MobileContainerProps {
  children: React.ReactNode;
}

export default function MobileContainer({ children }: MobileContainerProps) {
  return (
    <div className="min-h-screen bg-[#F5EFFF] flex items-center justify-center font-sans text-[#2B2B2B] p-0 md:p-4">
      {/* Fully Responsive Workspace Container */}
      <div className="w-full max-w-4xl min-h-screen md:min-h-[90vh] md:max-h-[94vh] bg-white md:rounded-[32px] md:shadow-[0_20px_50px_rgba(162,148,249,0.12)] md:border-2 border-[#CDC1FF]/30 relative overflow-hidden flex flex-col transition-all duration-300">
        {/* Content Viewport */}
        <div className="flex-1 flex flex-col relative w-full overflow-hidden" id="app-viewport">
          {children}
        </div>
      </div>
    </div>
  );
}

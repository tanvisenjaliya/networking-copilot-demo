import React from 'react';
import { Wifi } from 'lucide-react';

interface PhoneFrameProps {
  children: React.ReactNode;
  darkStatusBar?: boolean;
}

export const PhoneFrame: React.FC<PhoneFrameProps> = ({
  children,
  darkStatusBar = false,
}) => {
  return (
    <div className="w-full min-h-[100dvh] md:min-h-0 flex items-center justify-center">
      {/* Desktop iPhone 15 Pro Frame (hidden shell on <500px mobile via responsive classes) */}
      <div
        className="
          relative w-full h-[100dvh]
          min-[500px]:w-[390px] min-[500px]:h-[844px] min-[500px]:max-h-[94vh]
          min-[500px]:rounded-[52px] min-[500px]:border-[10px] min-[500px]:border-[#1C1C1E]
          min-[500px]:shadow-[0_28px_70px_-15px_rgba(0,0,0,0.38),0_0_0_1px_rgba(255,255,255,0.18)_inset]
          bg-linkedin-bg overflow-hidden flex flex-col select-none
        "
      >
        {/* Subtle side hardware buttons (visual only on desktop) */}
        {/* iOS Status Bar (fixed at top inside screen) */}
        <div
          className={`relative z-30 shrink-0 h-[47px] px-7 flex items-center justify-between text-[14px] font-semibold tracking-tight ${
            darkStatusBar ? 'bg-[#1B1F23] text-white' : 'bg-white text-[#000000E6]'
          }`}
        >
          {/* Left: 9:41 */}
          <span className="w-[54px] text-left font-semibold">9:41</span>

          {/* Center: Dynamic Island */}
          <div className="hidden min-[500px]:flex items-center justify-center w-[114px] h-[31px] bg-black rounded-full shadow-inner">
            <div className="w-2.5 h-2.5 rounded-full bg-[#151520] border border-[#2c2c38] ml-auto mr-3" />
          </div>

          {/* Right: Signal, Wi-Fi, Battery */}
          <div className="w-[68px] flex items-center justify-end gap-1.5">
            {/* Signal bars */}
            <div className="flex items-end gap-[1.5px] h-[10px]">
              <span className="w-[2.5px] h-[4px] rounded-[0.5px] bg-current" />
              <span className="w-[2.5px] h-[6px] rounded-[0.5px] bg-current" />
              <span className="w-[2.5px] h-[8px] rounded-[0.5px] bg-current" />
              <span className="w-[2.5px] h-[10px] rounded-[0.5px] bg-current" />
            </div>
            <Wifi className="w-[14px] h-[14px] stroke-[2.3]" />
            {/* Battery */}
            <div className="flex items-center gap-[1px]">
              <div className="w-[22px] h-[11px] rounded-[3px] border border-current/50 p-[1.5px] flex items-center">
                <div className="w-full h-full rounded-[1.5px] bg-current" />
              </div>
              <div className="w-[1.5px] h-[4px] rounded-r-sm bg-current/60" />
            </div>
          </div>
        </div>

        {/* App viewport */}
        <div className="relative flex-1 flex flex-col overflow-hidden bg-linkedin-bg">
          {children}
        </div>

        {/* Home indicator bar (fixed at bottom) */}
        <div
          className={`relative z-30 shrink-0 h-[22px] flex items-center justify-center ${
            darkStatusBar ? 'bg-[#1B1F23]' : 'bg-white'
          }`}
        >
          <div
            className={`w-[134px] h-[5px] rounded-full ${
              darkStatusBar ? 'bg-white/70' : 'bg-black/80'
            }`}
          />
        </div>
      </div>
    </div>
  );
};

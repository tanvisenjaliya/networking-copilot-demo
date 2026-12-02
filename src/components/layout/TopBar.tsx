import React from 'react';
import { MessageSquareMore, Search, Sparkles } from 'lucide-react';
import { Avatar } from '../ui/Avatar';
import { PERSONA } from '../../data/mock';

interface TopBarProps {
  onOpenDrawer: () => void;
  onOpenMessaging: () => void;
  onOpenCopilot: () => void;
  onSearchTap: () => void;
  unreadMessages: number;
}

export const TopBar: React.FC<TopBarProps> = ({
  onOpenDrawer,
  onOpenMessaging,
  onOpenCopilot,
  onSearchTap,
  unreadMessages,
}) => {
  return (
    <header className="shrink-0 bg-white border-b border-linkedin-border px-3 py-2 flex items-center gap-2.5 z-20">
      {/* Priya's avatar -> opens side drawer */}
      <button
        type="button"
        onClick={onOpenDrawer}
        className="min-w-[44px] min-h-[44px] -ml-1 flex items-center justify-center active:scale-95 transition"
        aria-label="Open profile drawer"
      >
        <Avatar
          name={PERSONA.name}
          bg={PERSONA.avatarBg}
          textColor={PERSONA.avatarText}
          size="sm"
        />
      </button>

      {/* Rounded grey search field */}
      <button
        type="button"
        onClick={onSearchTap}
        className="flex-1 h-[36px] bg-[#EEF3F8] rounded-md px-3 flex items-center gap-2 text-linkedin-secondary text-[14px] active:bg-[#E4ECF4] transition text-left"
      >
        <Search className="w-4 h-4 text-linkedin-secondary shrink-0" />
        <span className="truncate">Search</span>
      </button>

      {/* NEW Copilot sparkle icon with small blue dot */}
      <button
        type="button"
        onClick={onOpenCopilot}
        className="relative min-w-[44px] min-h-[44px] flex items-center justify-center rounded-full hover:bg-black/5 active:scale-95 transition"
        aria-label="Open Networking Copilot"
      >
        <div className="w-8 h-8 rounded-full ai-gradient-bg flex items-center justify-center">
          <Sparkles className="w-[18px] h-[18px] text-[#0A66C2]" />
        </div>
        <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-linkedin-blue ring-2 ring-white" />
      </button>

      {/* Messaging icon */}
      <button
        type="button"
        onClick={onOpenMessaging}
        className="relative min-w-[44px] min-h-[44px] -mr-1.5 flex items-center justify-center rounded-full hover:bg-black/5 active:scale-95 transition"
        aria-label="Open Messaging"
      >
        <MessageSquareMore className="w-[22px] h-[22px] text-linkedin-secondary" />
        {unreadMessages > 0 && (
          <span className="absolute top-1.5 right-1.5 min-w-[16px] h-[16px] px-1 rounded-full bg-[#CC1016] text-white text-[10px] font-bold flex items-center justify-center ring-2 ring-white">
            {unreadMessages}
          </span>
        )}
      </button>
    </header>
  );
};

import React from 'react';
import { Bell, Briefcase, Home, Sparkles, Users } from 'lucide-react';
import { TabId } from '../../types';
import { cn } from '../../lib/utils';

interface BottomTabBarProps {
  activeTab: TabId;
  onSelectTab: (tab: TabId) => void;
  notificationCount: number;
}

export const BottomTabBar: React.FC<BottomTabBarProps> = ({
  activeTab,
  onSelectTab,
  notificationCount,
}) => {
  const tabs: {
    id: TabId;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
    badge?: number;
    isNewDot?: boolean;
  }[] = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'network', label: 'My Network', icon: Users },
    { id: 'copilot', label: 'Copilot', icon: Sparkles, isNewDot: true },
    { id: 'notifications', label: 'Notifications', icon: Bell, badge: notificationCount },
    { id: 'jobs', label: 'Jobs', icon: Briefcase },
  ];

  return (
    <nav className="shrink-0 bg-white border-t border-linkedin-border grid grid-cols-5 h-[56px] z-20">
      {tabs.map(tab => {
        const Icon = tab.icon;
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            type="button"
            onClick={() => onSelectTab(tab.id)}
            className="relative flex flex-col items-center justify-center gap-0.5 min-h-[44px] active:scale-95 transition"
          >
            {isActive && (
              <span className="absolute top-0 left-3 right-3 h-[2px] bg-linkedin-text rounded-b" />
            )}
            <div className="relative">
              <Icon
                className={cn(
                  'w-[21px] h-[21px]',
                  isActive ? 'text-linkedin-text stroke-[2.3]' : 'text-linkedin-secondary stroke-[1.8]'
                )}
              />
              {tab.isNewDot && (
                <span className="absolute -top-0.5 -right-1.5 w-2 h-2 rounded-full bg-linkedin-blue ring-2 ring-white" />
              )}
              {typeof tab.badge === 'number' && tab.badge > 0 && (
                <span className="absolute -top-1 -right-2 min-w-[16px] h-[16px] px-1 rounded-full bg-[#CC1016] text-white text-[10px] font-bold flex items-center justify-center ring-2 ring-white">
                  {tab.badge}
                </span>
              )}
            </div>
            <span
              className={cn(
                'text-[10px] leading-tight tracking-tight',
                isActive ? 'font-semibold text-linkedin-text' : 'font-normal text-linkedin-secondary'
              )}
            >
              {tab.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
};
